"use client";

import { useEffect, useRef, useState } from "react";

const WORD = "TAPASYA";
const WIDTH = 1600;
const HEIGHT = 900;
const TOP = 10;
const SIDE_PADDING = 16;
const EDGE_HEIGHT = 870;
const CENTER_HEIGHT = 570;
const SOURCE_HEIGHT = 880;

/**
 * Warp the complete Anton word vertically, keeping one flat top edge.
 * A high-resolution alpha mask avoids clipping the glyphs or leaving seams.
 */
export default function TapasyaWordmark() {
  const ref = useRef<HTMLDivElement>(null);
  const [mask, setMask] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const renderWordmark = async () => {
      if (!ref.current) return;

      const fontFamily = getComputedStyle(ref.current).fontFamily;
      const font = `400 500px ${fontFamily}`;

      // Wait for the Next.js-loaded Anton font, rather than drawing its fallback.
      if (document.fonts) {
        await document.fonts.load(font, WORD).catch(() => undefined);
      }

      if (cancelled) return;

      const source = document.createElement("canvas");
      source.width = WIDTH;
      source.height = SOURCE_HEIGHT;

      const output = document.createElement("canvas");
      output.width = WIDTH;
      output.height = HEIGHT;

      const input = source.getContext("2d");
      const result = output.getContext("2d");

      if (!input || !result) return;

      input.font = font;
      input.textAlign = "left";
      input.textBaseline = "alphabetic";
      input.fillStyle = "#ffffff";

      const metrics = input.measureText(WORD);
      const glyphWidth =
        metrics.actualBoundingBoxLeft + metrics.actualBoundingBoxRight;
      const glyphHeight =
        metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent;

      if (!glyphWidth || !glyphHeight) return;

      // Normalize the complete word to fill our source canvas.
      input.save();
      input.translate(SIDE_PADDING, 0);
      input.scale(
        (WIDTH - SIDE_PADDING * 2) / glyphWidth,
        SOURCE_HEIGHT / glyphHeight,
      );
      input.fillText(
        WORD,
        metrics.actualBoundingBoxLeft,
        metrics.actualBoundingBoxAscent,
      );
      input.restore();

      // Resample the alpha channel directly, rather than making hundreds
      // of canvas drawImage calls. This keeps the curved edge seamless.
      const sourcePixels = input.getImageData(0, 0, WIDTH, SOURCE_HEIGHT).data;
      const warped = result.createImageData(WIDTH, HEIGHT);
      const pixels = warped.data;

      const columnHeights = Array.from({ length: WIDTH }, (_, x) => {
        const normalized = Math.abs((x + 0.5 - WIDTH / 2) / (WIDTH / 2));

        return (
          CENTER_HEIGHT +
          (EDGE_HEIGHT - CENTER_HEIGHT) * Math.pow(normalized, 1.8)
        );
      });

      for (let y = TOP; y < TOP + EDGE_HEIGHT; y++) {
        for (let x = 0; x < WIDTH; x++) {
          const height = columnHeights[x];
          const offset = y - TOP;
          if (offset >= height) continue;

          const sampleY = Math.max(
            0,
            Math.min(
              SOURCE_HEIGHT - 1,
              ((offset + 0.5) / height) * SOURCE_HEIGHT - 0.5,
            ),
          );
          const low = Math.floor(sampleY);
          const high = Math.min(low + 1, SOURCE_HEIGHT - 1);
          const mix = sampleY - low;

          const alpha =
            sourcePixels[(low * WIDTH + x) * 4 + 3] * (1 - mix) +
            sourcePixels[(high * WIDTH + x) * 4 + 3] * mix;

          const index = (y * WIDTH + x) * 4;
          pixels[index] = pixels[index + 1] = pixels[index + 2] = 255;
          pixels[index + 3] = alpha * Math.min(1, height - offset);
        }
      }

      result.putImageData(warped, 0, 0);

      if (!cancelled) setMask(`url("${output.toDataURL("image/png")}")`);
    };

    void renderWordmark();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative aspect-[10/9] w-full font-display"
    >
      {mask ? (
        <div
          className="absolute inset-0 bg-current"
          style={{
            maskImage: mask,
            maskSize: "100% 100%",
            maskRepeat: "no-repeat",
            WebkitMaskImage: mask,
            WebkitMaskSize: "100% 100%",
            WebkitMaskRepeat: "no-repeat",
          }}
        />
      ) : (
        // Usable heading while the font/mask initializes.
        <span
          className="
          absolute inset-x-0 top-0 origin-top scale-y-[1.7]
          whitespace-nowrap text-center text-[31cqw] leading-none
        "
        >
          {WORD}
        </span>
      )}
    </div>
  );
}
