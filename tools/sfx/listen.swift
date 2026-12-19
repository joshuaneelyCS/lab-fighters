// What Apple's own sound classifier hears in each file: one JSON line per file, {file, heard: {label: its highest confidence}}.
// Offline, nothing is played or sent anywhere. Used by tools/sfx/make.mjs to choose between takes.   swift listen.swift a.wav b.wav ...
import Foundation
import SoundAnalysis
final class Ear: NSObject, SNResultsObserving {
  var best: [String: Double] = [:]
  func request(_ request: SNRequest, didProduce result: SNResult) {
    guard let r = result as? SNClassificationResult else { return }
    for c in r.classifications.prefix(12) where c.confidence > 0.03 { best[c.identifier] = max(best[c.identifier] ?? 0, (c.confidence * 1000).rounded() / 1000) }
  }
}
for f in CommandLine.arguments.dropFirst() {
  let ear = Ear()
  do {
    let a = try SNAudioFileAnalyzer(url: URL(fileURLWithPath: f)), q = try SNClassifySoundRequest(classifierIdentifier: .version1)
    q.windowDuration = CMTimeMakeWithSeconds(1.0, preferredTimescale: 48000); q.overlapFactor = 0.75
    try a.add(q, withObserver: ear); a.analyze()
  } catch { FileHandle.standardError.write("\(f): \(error)\n".data(using: .utf8)!) }
  let j = try! JSONSerialization.data(withJSONObject: ["file": f, "heard": ear.best], options: [.sortedKeys])
  print(String(data: j, encoding: .utf8)!)
}
