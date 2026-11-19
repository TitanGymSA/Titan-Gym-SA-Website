(() => {
  function fitHeadlines() {
    const context = document.createElement("canvas").getContext("2d");
    if (!context) return;
    for (const svg of document.querySelectorAll("[data-titan-headline]")) {
      // The artwork lists words in layout order: eyebrow, main, right stack, bottom row.
      const words = Array.from(svg.querySelectorAll("text[data-word]"), (text) => {
        const font = getComputedStyle(text);
        context.font = `${font.fontStyle} ${font.fontWeight} 100px ${font.fontFamily}`;
        const ink = context.measureText(text.textContent);
        // SVG getBBox includes font-cell space; use visible glyph edges so
        // adjacent words sit close without changing their proportions.
        return { text, box: {
          x: -ink.actualBoundingBoxLeft,
          y: -ink.actualBoundingBoxAscent,
          width: ink.actualBoundingBoxLeft + ink.actualBoundingBoxRight,
          height: ink.actualBoundingBoxAscent + ink.actualBoundingBoxDescent,
        } };
      });
      if (words.length !== 5 || !words.every(({ box }) => box.width > 0)) continue;
      const [eyebrow, main, upperRight, lowerRight, bottomRow] = words;

      function place(word, x, top, scale = 1) {
        word.text.setAttribute("font-size", String(100 * scale));
        word.text.setAttribute("x", String(x - word.box.x * scale));
        word.text.setAttribute("y", String(top - word.box.y * scale));
        return top + word.box.height * scale;
      }

      const stackGap = 4;
      const upperScale = (main.box.height - stackGap) /
        (upperRight.box.height + upperRight.box.width / lowerRight.box.width * lowerRight.box.height);
      const stackWidth = upperRight.box.width * upperScale;
      const stackX = main.box.width + 12;
      const width = stackX + stackWidth;
      const unitsPerPixel = width / (svg.clientWidth || width);
      const eyebrowBottom = place(eyebrow, 2 * unitsPerPixel, 0, .30);
      const mainTop = eyebrowBottom + 1;
      const mainBottom = place(main, 0, mainTop);
      place(upperRight, stackX, mainTop, upperScale);
      const lowerScale = stackWidth / lowerRight.box.width * .95;
      const lowerWidth = lowerRight.box.width * lowerScale;
      place(lowerRight, stackX + (stackWidth - lowerWidth) / 2,
        mainBottom - lowerRight.box.height * lowerScale, lowerScale);
      const bottom = place(bottomRow, 0, mainBottom + 4, width / bottomRow.box.width);
      svg.setAttribute("viewBox", `0 0 ${width} ${bottom}`);
    }
  }

  window.addEventListener("titan-headline-ready", fitHeadlines);
  window.addEventListener("resize", fitHeadlines);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fitHeadlines, { once: true });
  else fitHeadlines();
  document.fonts.ready.then(fitHeadlines);
})();
