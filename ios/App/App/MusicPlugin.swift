import Foundation
import AVFoundation
import Capacitor

/// The menu music, played by the phone itself instead of by the game's page. The page gets only 3 ms of sound ready ahead (WebKit,
/// for anything that uses Web Audio), so whenever a heavy screen like the Lab kept it busy, the music dragged and broke up (the owner,
/// 2026-12-22). The players here run in the phone's own sound system, whatever the page is doing.
/// The game decides everything (index.html, "music"): when it plays, from where, how loud, and its fades. It hands over the track once,
/// and it is kept unpacked in Caches, so that a place in it is found to the sample and the loop stays on the beat.
/// The loop: each pass of the track starts `period` seconds after the last one did, under its last bars.
/// If anything outside stops the players (a call, headphones pulled out), "stopped" tells the game, which starts it again when it should.
/// Registered by GameViewController.capacitorDidLoad() (CapacitorView.swift); JavaScript calls it as "Music" (js/app/native.js).
@objc(MusicPlugin)
public class MusicPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "MusicPlugin"
    public let jsName = "Music"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "load", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "play", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "stop", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "level", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "state", returnType: CAPPluginReturnPromise)
    ]

    private let unpacking = DispatchQueue(label: "music.unpack", qos: .userInitiated)
    private var track: URL?          // main thread only, as is everything below
    private var run: MusicRun?
    private var halted = false       // stopped from outside, and the game hasn't been told

    override public func load() {
        let nc = NotificationCenter.default
        nc.addObserver(self, selector: #selector(interrupted(_:)), name: AVAudioSession.interruptionNotification, object: nil)
        nc.addObserver(self, selector: #selector(rerouted(_:)), name: AVAudioSession.routeChangeNotification, object: nil)
        nc.addObserver(self, selector: #selector(reset), name: AVAudioSession.mediaServicesWereResetNotification, object: nil)
        nc.addObserver(self, selector: #selector(away), name: UIApplication.didEnterBackgroundNotification, object: nil)
        nc.addObserver(self, selector: #selector(active), name: UIApplication.didBecomeActiveNotification, object: nil)
    }

    // MARK: what stops it from outside

    @objc private func interrupted(_ n: Notification) {
        let ended = (n.userInfo?[AVAudioSessionInterruptionTypeKey] as? UInt) == AVAudioSession.InterruptionType.ended.rawValue
        DispatchQueue.main.async { if ended { self.tellSoon() } else { self.halt() } }   // (nothing can play before it has ended)
    }
    @objc private func rerouted(_ n: Notification) {      // headphones in or out: it goes on by itself or it doesn't
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.4) { if let r = self.run, r.begun, !r.sounding { self.halt(); self.tellSoon() } }
    }
    @objc private func reset() { DispatchQueue.main.async { self.halt(); self.tellSoon() } }
    @objc private func away() { halt() }                  // (the page may be asleep before it can say stop)
    @objc private func active() { tellSoon() }
    private func halt() { if let r = run { r.end(fade: 0); run = nil; halted = true } }
    /// the game hears of it once the app is in front, unless it has started the music again by then (the page woke first)
    private func tellSoon() {
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.5) {
            guard self.halted, UIApplication.shared.applicationState == .active else { return }
            self.halted = false; if self.run == nil { self.notifyListeners("stopped", data: [:]) }
        }
    }

    // MARK: what the game asks for

    /// {key, data?}: gets a track ready. Without data (base64) it says whether it still has it: {ready}
    @objc func load(_ call: CAPPluginCall) {
        guard let key = call.getString("key"), key.range(of: "^[A-Za-z0-9-]{1,80}$", options: .regularExpression) != nil else { return call.reject("a key") }
        let b64 = call.getString("data")
        unpacking.async {
            do {
                let fm = FileManager.default, dir = try fm.url(for: .cachesDirectory, in: .userDomainMask, appropriateFor: nil, create: true).appendingPathComponent("music", isDirectory: true)
                let file = dir.appendingPathComponent(key + ".caf")
                if !fm.fileExists(atPath: file.path) {
                    guard let b64 else { return call.resolve(["ready": false]) }
                    guard let data = Data(base64Encoded: b64) else { return call.reject("not base64") }
                    try? fm.removeItem(at: dir)          // (the track before this one)
                    try fm.createDirectory(at: dir, withIntermediateDirectories: true)
                    try MusicRun.unpack(data, to: file)
                }
                let s = try AVAudioPlayer(contentsOf: file).duration
                DispatchQueue.main.async { self.track = file; call.resolve(["ready": true, "seconds": s]) }
            } catch { call.reject("could not unpack it: \(error.localizedDescription)") }
        }
    }

    /// {from, period, volume, fade, wait, level}: plays from `from` s into the track, `wait` s from now
    @objc func play(_ call: CAPPluginCall) {
        let from = call.getDouble("from") ?? 0, period = call.getDouble("period") ?? 0, volume = Float(call.getDouble("volume") ?? 0), fade = call.getDouble("fade") ?? 0, wait = call.getDouble("wait") ?? 0
        let level = Float(call.getDouble("level") ?? 1)
        DispatchQueue.main.async {
            guard let file = self.track else { return call.reject("no track") }
            self.run?.end(fade: 0); self.run = nil
            do {
                // it plays along with the game's own sounds and whatever else the phone is playing, and the silent switch silences it, as the page's sound does
                let s = AVAudioSession.sharedInstance(); if s.category != .ambient { try s.setCategory(.ambient) }
                let r = try MusicRun(file, from: from, period: period, volume: volume, level: level)
                guard r.start(wait: wait, fade: fade) else { return call.reject("it would not play") }
                self.run = r; self.halted = false; call.resolve()
            } catch { call.reject(error.localizedDescription) }
        }
    }

    /// {fade}: out over `fade` s, and gone
    @objc func stop(_ call: CAPPluginCall) {
        let fade = call.getDouble("fade") ?? 0
        DispatchQueue.main.async { self.run?.end(fade: fade); self.run = nil; self.halted = false; call.resolve() }
    }

    /// {to, fade}: the whole of it quieter or louder (0..1), as the page's master is
    @objc func level(_ call: CAPPluginCall) {
        let to = Float(call.getDouble("to") ?? 1), fade = call.getDouble("fade") ?? 0
        DispatchQueue.main.async { self.run?.setLevel(to, fade: fade); call.resolve() }
    }

    /// for the tests, and for finding out what a phone is doing
    @objc func state(_ call: CAPPluginCall) {
        DispatchQueue.main.async { call.resolve(self.run?.state ?? ["on": false]) }
    }
}

/// One stretch of the music, from its fade in to its fade out: two players that take turns, one pass of the track each.
/// Main thread only.
final class MusicRun: NSObject, AVAudioPlayerDelegate {
    private let players: [AVAudioPlayer], from: Double, period: Double, volume: Float
    private var level: Float, nextAt = 0.0, passes = 0, over = false
    private(set) var begun = false

    init(_ file: URL, from: Double, period: Double, volume: Float, level: Float) throws {
        players = [try AVAudioPlayer(contentsOf: file), try AVAudioPlayer(contentsOf: file)]
        let len = players[0].duration
        self.period = period > 1 && period <= len ? period : len
        self.from = min(max(0, from), max(0, self.period - 1)); self.volume = volume; self.level = level
        super.init()
        for p in players { p.delegate = self; p.prepareToPlay() }
    }

    func start(wait: Double, fade: Double) -> Bool {
        let a = players[0], b = players[1], lead = max(0.05, wait), at = a.deviceCurrentTime + lead
        a.volume = 0; a.currentTime = from; b.volume = volume * level
        nextAt = at + period - from
        guard a.play(atTime: at), b.play(atTime: nextAt) else { a.stop(); b.stop(); return false }
        passes = 2
        DispatchQueue.main.asyncAfter(deadline: .now() + lead) { [weak self] in
            guard let self, !self.over else { return }
            self.begun = true; a.setVolume(self.volume * self.level, fadeDuration: fade)
        }
        return true
    }

    func setLevel(_ v: Float, fade: Double) {
        level = v; guard !over else { return }
        for (i, p) in players.enumerated() where begun || i > 0 { p.setVolume(volume * v, fadeDuration: fade) }
    }

    func end(fade: Double) {
        guard !over else { return }
        over = true
        guard fade > 0, begun else { return players.forEach { $0.stop() } }
        players.forEach { $0.setVolume(0, fadeDuration: fade) }
        DispatchQueue.main.asyncAfter(deadline: .now() + fade + 0.05) { self.players.forEach { $0.stop() } }   // (this keeps it until then)
    }

    /// one pass is over (the other player is in the middle of the next): it waits for its turn after that
    func audioPlayerDidFinishPlaying(_ p: AVAudioPlayer, successfully flag: Bool) {
        DispatchQueue.main.async {
            guard !self.over else { return }
            self.nextAt += self.period; self.passes += 1
            p.currentTime = 0; p.volume = self.volume * self.level; p.prepareToPlay(); p.play(atTime: self.nextAt)
        }
    }

    var sounding: Bool { players.contains { $0.isPlaying } }
    var state: [String: Any] {
        ["on": !over, "begun": begun, "passes": passes, "clock": players[0].deviceCurrentTime, "nextAt": nextAt, "period": period,
         "at": players.map { $0.currentTime }, "playing": players.map { $0.isPlaying }, "volume": players.map { Double($0.volume) }]
    }

    /// the track as it comes (an mp3) into plain samples, written beside its place and then moved there whole
    static func unpack(_ data: Data, to file: URL) throws {
        let packed = file.deletingPathExtension().appendingPathExtension("mp3"), part = file.deletingPathExtension().appendingPathExtension("part.caf"), fm = FileManager.default
        try data.write(to: packed); defer { try? fm.removeItem(at: packed) }
        try? fm.removeItem(at: part)
        try autoreleasepool {
            let src = try AVAudioFile(forReading: packed), f = src.processingFormat
            let out = try AVAudioFile(forWriting: part, settings: [AVFormatIDKey: kAudioFormatLinearPCM, AVSampleRateKey: f.sampleRate, AVNumberOfChannelsKey: f.channelCount,
                AVLinearPCMBitDepthKey: 16, AVLinearPCMIsFloatKey: false, AVLinearPCMIsBigEndianKey: false], commonFormat: f.commonFormat, interleaved: f.isInterleaved)
            guard let buf = AVAudioPCMBuffer(pcmFormat: f, frameCapacity: 65536) else { throw CocoaError(.fileReadUnknown) }
            while src.framePosition < src.length { try src.read(into: buf); if buf.frameLength == 0 { break }; try out.write(from: buf) }
        }
        try fm.moveItem(at: part, to: file)
    }
}
