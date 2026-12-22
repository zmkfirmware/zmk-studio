import type { GetBehaviorDetailsResponse } from "@zmkfirmware/zmk-studio-ts-client/behaviors";
import type { Layer } from "@zmkfirmware/zmk-studio-ts-client/keymap";

/**
 * Get layer parameter label
 * @param metadata of a behavior
 * @param param1 behavior's parameter
 * @param layers list of layers
 *
 * @returns layer name or index if layer not found
 */
export function getLayerParameterLabel(
  metadata: GetBehaviorDetailsResponse["metadata"] | undefined,
  param1: number,
  layers: Pick<Layer, "id" | "name">[],
): string | undefined {
  // check if param1 is a layer
  const isLayerParameter =
    metadata?.length === 1 &&
    metadata[0].param1?.length === 1 &&
    !!metadata[0].param1[0].layerId;

  if (!isLayerParameter) {
    return undefined;
  }

  const layerIndex = layers.findIndex((layer) => layer.id === param1);
  if (layerIndex < 0) {
    return param1.toString();
  }

  return layers[layerIndex].name || layerIndex.toLocaleString();
}
