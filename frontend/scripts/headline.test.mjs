import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { runInNewContext } from "node:vm";
import { test } from "node:test";

const script = await readFile(new URL("../public/headline.js", import.meta.url), "utf8");

const homeWords = {
  make: ["MAKE", 205, 74, 0], feeling: ["FEELING", 440, 74, 1],
  good: ["GOOD", 310, 74, 2], connector: ["PART OF YOUR", 620, 73, 0],
  routine: ["ROUTINE", 500, 74, 2],
};

const cases = [
  ["home", 800, 1, homeWords],
  ["home", 800, 1.35, homeWords],
  ["membership", 272, 1.35, {
    membership: ["MEMBERSHIP", 470, 74, 1], options: ["OPTIONS", 345, 74, 1],
    choose: ["CHOOSE", 315, 74, 1], connector: ["HOW YOU", 360, 74, 0],
    train: ["TRAIN", 230, 74, 0],
  }],
];

for (const [page, clientWidth, widthFactor, specs] of cases) {
  test(`${page} headline packs visible letters at ${clientWidth}px with font width factor ${widthFactor}`, async () => {
    const nodes = Object.entries(specs).map(([key, [label]]) => ({
      dataset: { word: key }, textContent: label, attributes: {},
      setAttribute(name, value) { this.attributes[name] = Number(value); },
    }));
    const svg = { clientWidth, querySelectorAll: () => nodes, setAttribute() {} };
    runInNewContext(script, {
      window: { addEventListener() {} },
      getComputedStyle: () => ({ fontStyle: "normal", fontWeight: "700", fontFamily: "Impact" }),
      document: {
        readyState: "complete", fonts: { ready: Promise.resolve() },
        querySelectorAll: () => [svg],
        createElement: () => ({ getContext: () => ({
          measureText(label) {
            const [, width, ascent, descent] = Object.values(specs).find(([text]) => text === label);
            return { actualBoundingBoxLeft: 2, actualBoundingBoxRight: width * widthFactor - 2,
              actualBoundingBoxAscent: ascent, actualBoundingBoxDescent: descent };
          },
        }) }),
      },
    });
    await Promise.resolve();
    const [eyebrow, main, upperRight, lowerRight, bottomRow] = nodes.map((node) => {
      const [, width, ascent, descent] = specs[node.dataset.word];
      const scale = node.attributes["font-size"] / 100;
      const x = node.attributes.x - 2 * scale;
      const y = node.attributes.y - ascent * scale;
      return { x, y, width: width * widthFactor * scale,
        height: (ascent + descent) * scale, bottom: y + (ascent + descent) * scale };
    });
    const close = (a, b) => assert.ok(Math.abs(a - b) < .001, `${a} must match ${b}`);
    assert.ok(eyebrow.height < main.height * .35);
    close((eyebrow.x - main.x) * svg.clientWidth / (upperRight.x + upperRight.width - main.x), 2);
    assert.ok(main.y - eyebrow.bottom > 0 && main.y - eyebrow.bottom <= 2);
    assert.ok(upperRight.height < main.height * .8);
    close(upperRight.y, main.y);
    close(lowerRight.x + lowerRight.width / 2, upperRight.x + upperRight.width / 2);
    assert.ok(lowerRight.width < upperRight.width && lowerRight.width >= upperRight.width * .85);
    close(lowerRight.bottom, main.bottom);
    assert.ok(lowerRight.y > upperRight.bottom);
    assert.ok(upperRight.x > main.x + main.width);
    close(bottomRow.x, main.x);
    close(bottomRow.x + bottomRow.width, upperRight.x + upperRight.width);
    assert.ok(bottomRow.y - main.bottom > 0 && bottomRow.y - main.bottom <= 5);
  });
}
