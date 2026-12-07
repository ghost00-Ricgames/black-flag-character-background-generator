/**
 * Player-to-GM socket requests must remain modest in size.
 * Foundry v14.371 tightens WebSocket message limits; reject oversize requests
 * before emitting so the player receives a clear error instead of a timeout.
 * Count UTF-8 bytes, not UTF-16 code units (emoji can take 4 bytes each).
 */
export const MAX_REQUEST_BYTES = 60_000;

export function assertRequestSize(payload) {
  const json = JSON.stringify(payload ?? {});
  if (typeof json !== "string") throw new Error("Generator request is not serializable.");
  const bytes = new TextEncoder().encode(json).byteLength;
  if (bytes > MAX_REQUEST_BYTES) {
    throw new Error("Generator request is too large. Shorten the draft or questionnaire and try again.");
  }
  return bytes;
}
