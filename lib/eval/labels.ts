import type { ProviderId } from "../types";

/**
 * What the pages show instead of model names: the two reader models are "Reader 1" and "Reader 2", and the chair is
 * just "the chair". Also used in the chair's own prompt, so its written comment never names a vendor.
 */
export const READER_LABEL: Record<ProviderId, string> = { claude: "Reader 1", openai: "Reader 2", gemini: "Reader 3" };
