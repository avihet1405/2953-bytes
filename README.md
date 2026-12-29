# 2,953 Bytes

A manual for when the network is gone. It fits in one QR code, and it is full.

**Open it:** https://avihet1405.github.io/2953-bytes/

2,953 bytes is the most text one QR code can hold. Copy 1 of the manual uses every one of them. The text is inside the square itself, not behind a link, so a phone camera can read it with no network at all.

To write a line you have to take one out, and your line must fit in the hole. Then someone else points their phone at your screen, and they have copy 2. If you write less than you took out, the manual stays shorter for good.

- **Pass it on** shows the square full size for another camera.
- **Take a copy** reads someone else's square, by camera or from a picture.
- **By hand** turns one line into a 29 by 29 square that one person can read aloud, row by row, while another fills it in with a pencil.
- **Print** makes one A4 sheet.

Point at a line to see which squares it lives in.

## Does it scan?

In 63 simulated photos (tilt, blur, noise, uneven light, 2.5 to 8 pixels per box), ZXing, the reader inside this page, read 55 and Apple's Vision reader read 38. Those are simulations. Real phones, screens and hands will differ.

## Notes

- Nothing is sent anywhere. Your copy stays in your browser.
- "Fill every pot while the tap still runs." costs 40 bytes in English, 39 in Chinese and 99 in Gujarati.
- Copy 1 is a beginning, not official advice. Follow local emergency services when you can reach them.

`src/` holds the source: `npm install && npm test && npm run build`. The QR encoder (`qr.js`) is written for this piece, because it has to remember which square belongs to which line.

By Het Modi, made with the help of Claude (AI). Code: MIT. Reader: [zxing-wasm](https://github.com/Sec-ant/zxing-wasm) (MIT, with ZXing-C++, Apache-2.0). Font: Atkinson Hyperlegible Mono (OFL).
