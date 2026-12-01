import * as Crypto from "expo-crypto";

export function createIdempotencyKey(
  prefix = "ndensi",
): string {
  return `${prefix}-${Crypto.randomUUID()}`;
}