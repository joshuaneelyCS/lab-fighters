// Lifts the subject off each picture with the Mac's own Vision (the same cut as "Copy Subject" in Photos): out/<name>.png is the matte, grey, at the picture's size
import Foundation
import Vision
import CoreImage
let ctx = CIContext()
let a = CommandLine.arguments, out = a[1]
for p in a.dropFirst(2) {
  let u = URL(fileURLWithPath: p), name = u.deletingPathExtension().lastPathComponent
  guard let im = CIImage(contentsOf: u) else { print("no", p); continue }
  let h = VNImageRequestHandler(ciImage: im), r = VNGenerateForegroundInstanceMaskRequest()
  do {
    try h.perform([r])
    guard let o = r.results?.first else { print("nothing", name); continue }
    for i in o.allInstances {
      let m = try o.generateScaledMaskForImage(forInstances: IndexSet(integer: i), from: h)
      let c = CIImage(cvPixelBuffer: m)
      try ctx.writePNGRepresentation(of: c, to: URL(fileURLWithPath: "\(out)/\(name)-\(i).png"), format: .L8, colorSpace: CGColorSpace(name: CGColorSpace.linearGray)!)
    }
    print(name, o.allInstances.count, im.extent.size)
  } catch { print("err", name, error) }
}
