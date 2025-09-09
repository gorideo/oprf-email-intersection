import { randomPrivateKey } from "@cloudflare/voprf-ts";
import { readFile, stat, writeFile } from "fs/promises";
import { keyFileName, suite } from "./constants";

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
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
