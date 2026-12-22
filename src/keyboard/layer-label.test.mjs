import assert from "node:assert/strict";
import test from "node:test";

import { getLayerParameterLabel } from "./layer-label.ts";

const layerParameterMetadata = [
  { param1: [{ name: "Layer", layerId: {} }], param2: [] },
];

test("uses the matching layer name for a named layer ID", () => {
  const layers = [
    { id: 12, name: "Base" },
    { id: 37, name: "Navigation" },
  ];

  assert.equal(
    getLayerParameterLabel(layerParameterMetadata, 37, layers),
    "Navigation",
  );
});

test("uses the current index when the matching layer is unnamed", () => {
  const layers = [
    { id: 12, name: "Base" },
    { id: 37, name: "" },
  ];

  assert.equal(getLayerParameterLabel(layerParameterMetadata, 37, layers), "1");
});

test("resolves a reordered layer by ID rather than treating its ID as an index", () => {
  const layers = [
    { id: 37, name: "Navigation" },
    { id: 12, name: "Base" },
  ];

  assert.equal(
    getLayerParameterLabel(layerParameterMetadata, 12, layers),
    "Base",
  );
});

test("labels an unknown layer ID", () => {
  assert.equal(
    getLayerParameterLabel(layerParameterMetadata, 99, []),
    "Layer 99",
  );
});

test("returns undefined for HID and missing metadata so HID rendering remains the fallback", () => {
  /** @type {import("@zmkfirmware/zmk-studio-ts-client/behaviors").GetBehaviorDetailsResponse["metadata"]} */
  const hidMetadata = [
    {
      param1: [
        { name: "Key", hidUsage: { keyboardMax: 100, consumerMax: 0 } },
      ],
      param2: [],
    },
  ];

  assert.equal(getLayerParameterLabel(hidMetadata, 4, []), undefined);
  assert.equal(getLayerParameterLabel(undefined, 4, []), undefined);
});
