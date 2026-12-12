import Foundation
import CryptoKit

/// The game's updates without a new build: what a signed update is, and how one is checked and unpacked.
/// Only Foundation and CryptoKit, so tests/web-update.test.mjs can compile it on a Mac and run it against the files
/// tools/app/pack.mjs makes. WebUpdatePlugin.swift does the downloading and the switching.
///
/// An update is two files on GitHub, at one address that is built into the app:
/// - update.json: {"manifest": base64 of the manifest's JSON, "signature": base64 of its Ed25519 signature}. Only a
///   signature made with the owner's private key (kept by the owner and as a GitHub secret) matches `publicKey`.
/// - web-<version>.lfpack: the game's files (HTML, JavaScript, CSS, pictures, sounds; never native code), checked
///   against the size and SHA-256 in the signed manifest before anything is written.
enum WebUpdateCore {
    /// where updates come from: fixed here, nothing at runtime can change it (tools/app/app.json "updates" must match)
    static let base = URL(string: "https://github.com/joshuaneelyCS/lab-fighters/releases/download/app-web/")!
    static let manifestName = "update.json"
    /// the owner's public key (raw Ed25519, base64; tools/app/app.json "updateKey" must match)
    static let publicKey = "nX+vsVqreWZGMTC8Vzh8KdaFeNiHdwqBJxscm5nmGzw="
    /// which native code an update is made for, like Expo's runtime version: an update for another runtime is never
    /// installed. Raise it here and in tools/app/app.json ("runtime") when game code starts needing native code that
    /// older builds don't have; those builds then keep their own game until they're replaced.
    static let runtime = 1
    static let maxPack = 96 * 1024 * 1024

    struct Manifest: Decodable, Equatable {
        let v: Int
        let version: String
        let time: Double
        let runtime: Int
        let file: String
        let size: Int
        let sha256: String
    }

    enum Failure: Error, Equatable, CustomStringConvertible {
        case badEnvelope, badSignature, badManifest, badSize, badChecksum, badPack(String)
        var description: String {
            switch self {
            case .badEnvelope: return "badEnvelope"
            case .badSignature: return "badSignature"
            case .badManifest: return "badManifest"
            case .badSize: return "badSize"
            case .badChecksum: return "badChecksum"
            case .badPack(let why): return "badPack(\(why))"
            }
        }
    }

    /// update.json's manifest, if (and only if) it is signed with `key`
    static func verify(envelope data: Data, key: String = publicKey) throws -> Manifest {
        guard let obj = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
              let m64 = obj["manifest"] as? String, let s64 = obj["signature"] as? String,
              let bytes = Data(base64Encoded: m64), let sig = Data(base64Encoded: s64),
              let raw = Data(base64Encoded: key) else { throw Failure.badEnvelope }
        guard let pub = try? Curve25519.Signing.PublicKey(rawRepresentation: raw),
              pub.isValidSignature(sig, for: bytes) else { throw Failure.badSignature }
        guard let m = try? JSONDecoder().decode(Manifest.self, from: bytes), m.v == 1, isVersion(m.version),
              m.time > 0, m.size > 0, m.size <= maxPack, isHex64(m.sha256), m.file == "web-\(m.version).lfpack"
        else { throw Failure.badManifest }
        return m
    }

    /// a version names a folder: short, lowercase letters, digits and dashes only
    static func isVersion(_ s: String) -> Bool { s.range(of: "^[0-9a-z][0-9a-z-]{5,47}$", options: .regularExpression) != nil }
    static func isHex64(_ s: String) -> Bool { s.range(of: "^[0-9a-f]{64}$", options: .regularExpression) != nil }
    /// a file's place in the game: folders and names of letters, digits, dot, dash and underscore, none starting with a dot
    static func isPath(_ s: String) -> Bool {
        s.count <= 240 && s.range(of: "^[A-Za-z0-9_][A-Za-z0-9._-]*(/[A-Za-z0-9_][A-Za-z0-9._-]*)*$", options: .regularExpression) != nil
    }

    /// the pack named in a manifest, always at the fixed address
    static func packURL(_ m: Manifest, base: URL = base) -> URL { base.appendingPathComponent(m.file) }

    static func check(pack: Data, against m: Manifest) throws {
        guard pack.count == m.size else { throw Failure.badSize }
        let hex = SHA256.hash(data: pack).map { String(format: "%02x", $0) }.joined()
        guard hex == m.sha256 else { throw Failure.badChecksum }
    }

    /// The pack is raw DEFLATE of: "LFPACK1\n", a JSON list [[path, bytes], ...] on one line, "\n", then every file's
    /// bytes one after another. Writes the files into `dir` (made here). Throws before writing anything if the pack
    /// isn't exactly that, has a path outside the folder, or has no index.html.
    static func unpack(_ pack: Data, into dir: URL) throws {
        guard let raw = try? (pack as NSData).decompressed(using: .zlib) as Data else { throw Failure.badPack("inflate") }
        let magic = Data("LFPACK1\n".utf8)
        guard raw.count > magic.count, raw.prefix(magic.count) == magic else { throw Failure.badPack("magic") }
        let start = raw.startIndex + magic.count
        guard let nl = raw[start...].firstIndex(of: 0x0A),
              let list = try? JSONSerialization.jsonObject(with: raw.subdata(in: start..<nl)) as? [[Any]]
        else { throw Failure.badPack("header") }
        var at = nl + 1, seen = Set<String>(), files: [(String, Range<Int>)] = []
        for e in list {
            guard e.count == 2, let p = e[0] as? String, let n = (e[1] as? NSNumber)?.intValue, n >= 0,
                  isPath(p), !seen.contains(p) else { throw Failure.badPack("entry") }
            guard n <= raw.endIndex - at else { throw Failure.badPack("short") }
            files.append((p, at..<(at + n))); seen.insert(p); at += n
        }
        guard at == raw.endIndex else { throw Failure.badPack("long") }
        guard seen.contains("index.html") else { throw Failure.badPack("no index.html") }
        let fm = FileManager.default
        try fm.createDirectory(at: dir, withIntermediateDirectories: true)
        for (p, r) in files {
            let url = dir.appendingPathComponent(p, isDirectory: false)
            try fm.createDirectory(at: url.deletingLastPathComponent(), withIntermediateDirectories: true)
            try raw.subdata(in: r).write(to: url)
        }
    }
}
