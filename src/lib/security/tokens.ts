import "server-only";
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { getServerEnv } from "@/lib/env.server";

const TOKEN_MIN_LENGTH = 32;

export function generateOpaqueToken(byteLength = 32): string {
  return randomBytes(byteLength).toString("base64url");
}

export function generatePublicSlug(byteLength = 9): string {
  return randomBytes(byteLength).toString("base64url");
}

export function hmacSha256Hex(value: string, secret: string): string {
  return createHmac("sha256", secret).update(value, "utf8").digest("hex");
}

export function hashCreatorToken(rawToken: string): string {
  if (rawToken.length < TOKEN_MIN_LENGTH) {
    throw new Error("Creator token does not meet minimum entropy length.");
  }
  const { CREATOR_TOKEN_PEPPER } = getServerEnv();
  return hmacSha256Hex(`creator:${rawToken}`, CREATOR_TOKEN_PEPPER);
}

export function verifyCreatorToken(
  rawToken: string,
  storedHashHex: string
): boolean {
  if (!rawToken || rawToken.length < TOKEN_MIN_LENGTH || !storedHashHex) {
    return false;
  }

  let candidateHex: string;
  try {
    candidateHex = hashCreatorToken(rawToken);
  } catch {
    return false;
  }

  const candidateBuf = Buffer.from(candidateHex, "hex");
  const storedBuf = Buffer.from(storedHashHex, "hex");

  if (
    candidateBuf.length === 0 ||
    candidateBuf.length !== storedBuf.length
  ) {
    return false;
  }

  return timingSafeEqual(candidateBuf, storedBuf);
}

export function hashVisitorId(rawVisitorId: string): string {
  const { VISITOR_HASH_SECRET } = getServerEnv();
  return hmacSha256Hex(`visitor:${rawVisitorId}`, VISITOR_HASH_SECRET);
}

export function hashIpAddress(rawIp: string): string {
  const { VISITOR_HASH_SECRET } = getServerEnv();
  return hmacSha256Hex(`ip:${rawIp}`, VISITOR_HASH_SECRET);
}
