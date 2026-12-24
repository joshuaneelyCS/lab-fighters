// How much a voice take laughs, for picking the best of several (voice.mjs, "takes" in voice.json): one JSON line per file,
// {"file", "laughs": seconds of laughter, "at": [[from, to], ...]}. Apple's own sound classifier, on this Mac: nothing is
// played or sent anywhere. It listens to a second at a time, every quarter of one; a laugh is a second it calls laughter,
// giggling, a chuckle or a snicker, over 0.2 sure: speech is what it hears
// first, and of 484 lines of this voice (2026-12-23) 1% of those with no direction pass that, and 22% of those told to laugh.   swift voice_laughs.swift a.wav b.wav ...
import Foundation
import SoundAnalysis
let LAUGHS: Set<String> = ["laughter", "giggling", "chuckle_chortle", "snicker", "belly_laugh", "baby_laughter"]
final class Ear: NSObject, SNResultsObserving {
  var at: [(Double, Double)] = []
  func request(_ request: SNRequest, didProduce result: SNResult) {
    guard let r = result as? SNClassificationResult else { return }
    let sure = r.classifications.filter { LAUGHS.contains($0.identifier) }.map { $0.confidence }.max() ?? 0
    if sure < 0.2 { return }
    let mid = r.timeRange.start.seconds + r.timeRange.duration.seconds / 2, a = mid - 0.125, b = mid + 0.125   // (its own quarter)
    if let l = at.last, a - l.1 < 0.3 { at[at.count - 1].1 = b } else { at.append((a, b)) }
  }
}
for f in CommandLine.arguments.dropFirst() {
  let ear = Ear()
  do {
    let a = try SNAudioFileAnalyzer(url: URL(fileURLWithPath: f)), q = try SNClassifySoundRequest(classifierIdentifier: .version1)
    q.windowDuration = CMTimeMakeWithSeconds(1.0, preferredTimescale: 48000); q.overlapFactor = 0.75
    try a.add(q, withObserver: ear); a.analyze()
  } catch { FileHandle.standardError.write("\(f): \(error)\n".data(using: .utf8)!); exit(1) }
  let r2 = { (x: Double) in (x * 100).rounded() / 100 }
  let j = try! JSONSerialization.data(withJSONObject: ["file": f, "laughs": r2(ear.at.reduce(0) { $0 + $1.1 - $1.0 }), "at": ear.at.map { [r2($0.0), r2($0.1)] }] as [String: Any], options: [.sortedKeys, .withoutEscapingSlashes])
  print(String(data: j, encoding: .utf8)!)
}
