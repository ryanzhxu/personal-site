// Renders the Open Graph card at exactly 1200x630.
//
// Drawn rather than screenshotted: the browser screenshot path downscales, and
// an upscaled OG card looks soft in exactly the place it matters — a LinkedIn
// or Slack preview. CoreText draws at native resolution with the real brand
// fonts, and the result is reproducible.
//
//   swift scripts/make-og-image.swift <SpaceGrotesk.ttf> <IBMPlexMono.ttf> <out.png>
//
// Source fonts are the OFL variable/static TTFs from google/fonts. They are not
// committed; the woff2 files the site ships cannot be registered with CoreText.

import Foundation
import CoreGraphics
import CoreText
import ImageIO
import UniformTypeIdentifiers

let args = CommandLine.arguments
guard args.count == 4 else {
    print("usage: make-og-image <display.ttf> <mono.ttf> <out.png>")
    exit(64)
}

let W = 1200, H = 630

// Signal palette. Must stay in step with src/app/globals.css.
func rgb(_ r: Int, _ g: Int, _ b: Int, _ a: CGFloat = 1) -> CGColor {
    CGColor(red: CGFloat(r)/255, green: CGFloat(g)/255, blue: CGFloat(b)/255, alpha: a)
}
let bg     = rgb(0x10, 0x0d, 0x09)
let text   = rgb(0xf3, 0xf1, 0xea)
let muted  = rgb(0xa8, 0xa4, 0x9b)
let accent = rgb(0xe8, 0x70, 0x3c)

func registerFont(_ path: String) -> String? {
    let url = URL(fileURLWithPath: path) as CFURL
    CTFontManagerRegisterFontsForURL(url, .process, nil)
    guard let provider = CGDataProvider(url: url),
          let cg = CGFont(provider),
          let name = cg.postScriptName as String? else { return nil }
    return name
}

guard let displayName = registerFont(args[1]),
      let monoName = registerFont(args[2]) else {
    print("ERR: could not register fonts"); exit(1)
}

let space = CGColorSpaceCreateDeviceRGB()
guard let ctx = CGContext(data: nil, width: W, height: H, bitsPerComponent: 8,
                          bytesPerRow: 0, space: space,
                          bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue) else {
    print("ERR: context"); exit(1)
}

// CoreGraphics origin is bottom-left; flip so all coordinates below can be
// written top-left, matching the CSS this mirrors.
ctx.translateBy(x: 0, y: CGFloat(H))
ctx.scaleBy(x: 1, y: -1)

ctx.setFillColor(bg)
ctx.fill(CGRect(x: 0, y: 0, width: W, height: H))

// ---- dot grid ------------------------------------------------------------
let gap: CGFloat = 34
ctx.setFillColor(rgb(0xf3, 0xf1, 0xea, 0.13))
var gy = gap / 2
while gy < CGFloat(H) {
    var gx = gap / 2
    while gx < CGFloat(W) {
        ctx.fillEllipse(in: CGRect(x: gx - 1.3, y: gy - 1.3, width: 2.6, height: 2.6))
        gx += gap
    }
    gy += gap
}

// ---- radar, upper right --------------------------------------------------
let cx: CGFloat = 1010, cy: CGFloat = 170
for r in [292.0, 195.0, 98.0] {
    ctx.setStrokeColor(rgb(0xe8, 0x70, 0x3c, 0.16))
    ctx.setLineWidth(1.5)
    ctx.strokeEllipse(in: CGRect(x: cx - r, y: cy - r, width: r*2, height: r*2))
}
ctx.setFillColor(rgb(0xe8, 0x70, 0x3c, 0.14))
ctx.beginPath()
ctx.move(to: CGPoint(x: cx, y: cy))
ctx.addArc(center: CGPoint(x: cx, y: cy), radius: 292,
           startAngle: -0.52, endAngle: 0, clockwise: false)
ctx.closePath()
ctx.fillPath()
ctx.setStrokeColor(rgb(0xe8, 0x70, 0x3c, 0.09))
ctx.setLineWidth(1.5)
ctx.move(to: CGPoint(x: cx, y: cy - 292)); ctx.addLine(to: CGPoint(x: cx, y: cy + 292))
ctx.move(to: CGPoint(x: cx - 292, y: cy)); ctx.addLine(to: CGPoint(x: cx + 292, y: cy))
ctx.strokePath()

// ---- text ----------------------------------------------------------------
func draw(_ string: String, font: String, size: CGFloat, color: CGColor,
          x: CGFloat, y: CGFloat, tracking: CGFloat = 0) {
    let f = CTFontCreateWithName(font as CFString, size, nil)
    // CoreText's own attribute keys, not NSAttributedString.Key — those come
    // from AppKit/UIKit, which this script deliberately does not import.
    var attrs: [CFString: Any] = [
        kCTFontAttributeName: f,
        kCTForegroundColorAttributeName: color,
    ]
    if tracking != 0 { attrs[kCTKernAttributeName] = tracking }
    let line = CTLineCreateWithAttributedString(
        CFAttributedStringCreate(nil, string as CFString, attrs as CFDictionary))
    ctx.saveGState()
    // Flip back for text so glyphs are not drawn upside down.
    ctx.textMatrix = CGAffineTransform(scaleX: 1, y: -1)
    ctx.textPosition = CGPoint(x: x, y: y)
    CTLineDraw(line, ctx)
    ctx.restoreGState()
}

draw("RYAN XU", font: monoName, size: 20, color: accent, x: 80, y: 100, tracking: 4.4)

// Headline, wrapped by hand: three balanced lines beat an automatic break here.
let headline = ["Backend. Applied AI.", "Fintech-grade", "reliability."]
var hy: CGFloat = 190
for line in headline {
    draw(line, font: displayName, size: 76, color: text, x: 80, y: hy)
    hy += 84
}

// ---- footer --------------------------------------------------------------
ctx.setStrokeColor(rgb(0xff, 0xff, 0xff, 0.12))
ctx.setLineWidth(1)
ctx.move(to: CGPoint(x: 80, y: 500)); ctx.addLine(to: CGPoint(x: CGFloat(W) - 80, y: 500))
ctx.strokePath()

draw("Role", font: monoName, size: 19, color: muted, x: 80, y: 552)
draw("Software engineer", font: monoName, size: 19, color: text, x: 133, y: 552)
draw("Focus", font: monoName, size: 19, color: muted, x: 360, y: 552)
draw("Backend / platform", font: monoName, size: 19, color: text, x: 428, y: 552)
draw("ryanxu.dev", font: monoName, size: 26, color: text, x: 940, y: 554)

// ---- write ---------------------------------------------------------------
guard let image = ctx.makeImage(),
      let dest = CGImageDestinationCreateWithURL(
        URL(fileURLWithPath: args[3]) as CFURL, UTType.png.identifier as CFString, 1, nil)
else { print("ERR: encode"); exit(1) }
CGImageDestinationAddImage(dest, image, nil)
guard CGImageDestinationFinalize(dest) else { print("ERR: write"); exit(1) }
print("OK \(image.width)x\(image.height)")
