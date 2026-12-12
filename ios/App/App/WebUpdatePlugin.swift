import Foundation
import UIKit
import Capacitor

/// The game's updates without a new build, the way Expo's updates work (js/app/native.js asks; WebUpdateCore.swift
/// checks). Only the game's own files (HTML, JavaScript, CSS, pictures, sounds) are ever downloaded, never native code,
/// and only from the one address in WebUpdateCore, signed with the owner's key, and made for this build's runtime.
///
/// A downloaded copy lives in Library/NoCloud/ionic_built_snapshots/<version>, where Capacitor itself loads a saved
/// copy from at launch (CAPBridgeViewController.updateAppLocationIfNeeded, keyed by "serverBasePath"). Capacitor
/// forgets it when a new build is installed, so a new build always starts with the game inside it.
///
/// Switching is a trial: the new copy has to call ready() within `trialSeconds`, or the app goes back to the last copy
/// that did (or the built-in one) and never tries that version again. So does a trial that the app closed during.
@objc(WebUpdatePlugin)
public class WebUpdatePlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "WebUpdatePlugin"
    public let jsName = "WebUpdate"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "info", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "check", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "apply", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "ready", returnType: CAPPluginReturnPromise)
    ]

    private let trialSeconds = 20.0
    private let defaults = UserDefaults.standard
    private enum Key {
        static let good = "lf.web.good"      // the copy that last started fine (none: the built-in game)
        static let trial = "lf.web.trial"    // the copy being tried
        static let next = "lf.web.next"      // downloaded, waiting for a menu to switch on
        static let bad = "lf.web.bad"        // versions that didn't start: never tried again
        static let build = "lf.web.build"    // the app build these belong to
    }
    private let lock = NSLock()
    private var checking = false
    private var watchdog: DispatchWorkItem?
    private lazy var session: URLSession = {
        let c = URLSessionConfiguration.ephemeral
        c.requestCachePolicy = .reloadIgnoringLocalCacheData
        c.timeoutIntervalForRequest = 20
        c.timeoutIntervalForResource = 180
        c.waitsForConnectivity = false
        return URLSession(configuration: c)
    }()

    // where updates come from and whose signature counts. Release builds: only WebUpdateCore's. A Debug build (the
    // simulator test in tests/web-update.test.mjs) may be pointed at a local server and a test key.
    private var base: URL {
        #if DEBUG
        if let s = ProcessInfo.processInfo.environment["LF_UPDATE_BASE"], let u = URL(string: s) { return u }
        #endif
        return WebUpdateCore.base
    }
    private var key: String {
        #if DEBUG
        if let k = ProcessInfo.processInfo.environment["LF_UPDATE_KEY"] { return k }
        #endif
        return WebUpdateCore.publicKey
    }

    static var snapshots: URL {
        FileManager.default.urls(for: .libraryDirectory, in: .userDomainMask)[0]
            .appendingPathComponent("NoCloud", isDirectory: true)
            .appendingPathComponent("ionic_built_snapshots", isDirectory: true)
    }
    private func folder(_ v: String) -> URL { Self.snapshots.appendingPathComponent(v, isDirectory: true) }
    private func hasCopy(_ v: String) -> Bool {
        WebUpdateCore.isVersion(v) && FileManager.default.fileExists(atPath: folder(v).appendingPathComponent("index.html").path)
    }
    private var running: String { KeyValueStore.standard["serverBasePath", as: String.self] ?? "" }
    private func persist(_ v: String?) { KeyValueStore.standard["serverBasePath"] = (v?.isEmpty ?? true) ? nil : v }
    private var bad: [String] { defaults.stringArray(forKey: Key.bad) ?? [] }
    private func markBad(_ v: String) { defaults.set(Array((bad + [v]).suffix(20)), forKey: Key.bad) }

    // runs while the app starts, before Capacitor picks which copy to load
    override public func load() {
        let build = Bundle.main.infoDictionary?["CFBundleVersion"] as? String ?? ""
        if defaults.string(forKey: Key.build) != build {
            // a new build: its own game first (Capacitor forgets the saved copy too); old downloads go
            for k in [Key.good, Key.trial, Key.next, Key.bad] { defaults.removeObject(forKey: k) }
            defaults.set(build, forKey: Key.build)
            try? FileManager.default.removeItem(at: Self.snapshots)
            return
        }
        if let t = defaults.string(forKey: Key.trial) {          // closed or crashed before the copy said it started
            CAPLog.print("⚡️  WebUpdate: \(t) never started, back to \(defaults.string(forKey: Key.good) ?? "the built-in game")")
            markBad(t)
            defaults.removeObject(forKey: Key.trial)
            persist(defaults.string(forKey: Key.good))
        }
        let cur = running
        if !cur.isEmpty && !hasCopy(cur) { persist(nil) }        // a saved copy that's gone: the built-in game
    }

    @objc func info(_ call: CAPPluginCall) {
        call.resolve(["runtime": WebUpdateCore.runtime, "running": running.isEmpty ? "built-in" : running,
                      "next": defaults.string(forKey: Key.next) ?? "", "bad": bad])
    }

    /// Looks for a newer game than `current` (the running copy's time). Resolves {status}: "ready" (downloaded and
    /// checked: apply({version}) switches to it), "none", "incompatible" (made for another runtime) or "failed" {error}.
    @objc func check(_ call: CAPPluginCall) {
        let current = call.getDouble("current") ?? 0
        guard setChecking(true) else { return call.resolve(["status": "busy"]) }
        Task {
            defer { _ = self.setChecking(false) }
            do {
                let (data, resp) = try await session.data(from: base.appendingPathComponent(WebUpdateCore.manifestName))
                guard (resp as? HTTPURLResponse)?.statusCode == 200 else { return call.resolve(["status": "none"]) }
                let m = try WebUpdateCore.verify(envelope: data, key: key)
                guard m.runtime == WebUpdateCore.runtime else {
                    return call.resolve(["status": "incompatible", "version": m.version, "runtime": m.runtime])
                }
                guard m.time > current, !bad.contains(m.version), m.version != running else {
                    return call.resolve(["status": "none", "version": m.version])
                }
                if !hasCopy(m.version) {
                    let (pack, r2) = try await session.data(from: WebUpdateCore.packURL(m, base: base))
                    guard (r2 as? HTTPURLResponse)?.statusCode == 200 else { throw WebUpdateCore.Failure.badSize }
                    try WebUpdateCore.check(pack: pack, against: m)
                    let fm = FileManager.default, part = Self.snapshots.appendingPathComponent(".part-\(m.version)", isDirectory: true)
                    try? fm.removeItem(at: part)
                    try? fm.removeItem(at: folder(m.version))
                    do {
                        try WebUpdateCore.unpack(pack, into: part)
                        try fm.moveItem(at: part, to: folder(m.version))
                    } catch { try? fm.removeItem(at: part); throw error }
                }
                defaults.set(m.version, forKey: Key.next)
                call.resolve(["status": "ready", "version": m.version])
            } catch {
                call.resolve(["status": "failed", "error": String(describing: error)])
            }
        }
    }

    /// Switches to a downloaded copy now (the page reloads into it). It must call ready() within the trial.
    @objc func apply(_ call: CAPPluginCall) {
        guard let v = call.getString("version"), hasCopy(v), !bad.contains(v) else { return call.reject("no such copy") }
        defaults.set(v, forKey: Key.trial)
        defaults.removeObject(forKey: Key.next)
        persist(v)
        call.resolve()
        DispatchQueue.main.async {
            self.switchTo(v)
            self.watchdog?.cancel()
            let w = DispatchWorkItem { [weak self] in self?.giveUp(v) }
            self.watchdog = w
            DispatchQueue.main.asyncAfter(deadline: .now() + self.trialSeconds, execute: w)
        }
    }

    /// The running game started fine: a copy on trial becomes the good one, and older copies are deleted.
    @objc func ready(_ call: CAPPluginCall) {
        let cur = running
        if let t = defaults.string(forKey: Key.trial), t == cur {
            defaults.set(t, forKey: Key.good)
            defaults.removeObject(forKey: Key.trial)
            DispatchQueue.main.async { self.watchdog?.cancel(); self.watchdog = nil }
        }
        if cur.isEmpty { defaults.removeObject(forKey: Key.good) }
        let keep = Set([cur, defaults.string(forKey: Key.next) ?? ""])
        if let names = try? FileManager.default.contentsOfDirectory(atPath: Self.snapshots.path) {
            for n in names where !keep.contains(n) { try? FileManager.default.removeItem(at: Self.snapshots.appendingPathComponent(n)) }
        }
        call.resolve(["running": cur.isEmpty ? "built-in" : cur])
    }

    /// one check at a time: false if one is already running (when asked to start one)
    private func setChecking(_ on: Bool) -> Bool {
        lock.lock(); defer { lock.unlock() }
        if on && checking { return false }
        checking = on
        return true
    }

    private func giveUp(_ v: String) {
        guard defaults.string(forKey: Key.trial) == v else { return }
        let good = defaults.string(forKey: Key.good)
        CAPLog.print("⚡️  WebUpdate: \(v) didn't start in \(Int(trialSeconds)) s, back to \(good ?? "the built-in game")")
        markBad(v)
        defaults.removeObject(forKey: Key.trial)
        persist(good)
        switchTo(good)
    }

    private func switchTo(_ v: String?) {
        guard let vc = bridge?.viewController as? CAPBridgeViewController else { return }
        if let v = v, hasCopy(v) { vc.setServerBasePath(path: folder(v).path) }
        else if let builtIn = Bundle.main.url(forResource: "public", withExtension: nil) { vc.setServerBasePath(path: builtIn.path) }
    }
}
