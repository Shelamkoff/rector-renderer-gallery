/** @typedef {'L' | 'P' | 'S'} Orientation */
/**
 * Create the gallery renderer and own image notifications and opened viewers.
 * @param {string} classPrefix
 * @param {Record<string, import('@shelamkoff/rector-model/shared/localeTypes.js').LocaleValue>} locale
 * @returns {import('@shelamkoff/rector-model/renderer/runtimeTypes.js').BlockRendererDefinition<import('@shelamkoff/rector-model/shared/blockDataTypes.js').GalleryBlock>}
 */
export function createGalleryRenderer(classPrefix: string, locale: Record<string, import("@shelamkoff/rector-model/shared/localeTypes.js").LocaleValue>): import("@shelamkoff/rector-model/renderer/runtimeTypes.js").BlockRendererDefinition<import("@shelamkoff/rector-model/shared/blockDataTypes.js").GalleryBlock>;
export type Orientation = "L" | "P" | "S";
