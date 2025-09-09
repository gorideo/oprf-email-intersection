import { randomPrivateKey } from "@cloudflare/voprf-ts";
import { readFile, stat, writeFile } from "fs/promises";
import { keyFileName, suite } from "./constants";

export function normalizeEmail(email: string): string {
  const trimmedEmail = email.trim().toLowerCase();

  // Check if it's a Gmail address
  const [username, domain] = trimmedEmail.split("@");
  if (!domain || !username) return trimmedEmail;

  if (domain === "gmail.com" || domain === "googlemail.com") {
    // Gmail-specific normalization:
    // 1. Remove dots from username
    // 2. Remove everything after + (including the +)
    let normalizedUsername = username.replace(/\./g, "");
    const plusIndex = normalizedUsername.indexOf("+");
    if (plusIndex !== -1) {
      normalizedUsername = normalizedUsername.substring(0, plusIndex);
    }

    // Always use gmail.com as the domain (googlemail.com is an alias)
    return `${normalizedUsername}@gmail.com`;
  }

  return trimmedEmail;
}

export async function generatePrivateKey() {
  try {
    const fileContents = await readFile(keyFileName);
    return Buffer.from(fileContents.toString(), "base64");
  } catch {
    const key = await randomPrivateKey(suite);
    const buffer = Buffer.from(key);
    await writeFile(keyFileName, buffer.toString("base64"));
    return buffer;
  }
}

export async function loadPublicKey() {
  const data = await readFile("public_key.txt");
  return Buffer.from(data.toString(), "base64");
}
