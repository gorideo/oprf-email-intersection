import { generatePublicKey } from "@cloudflare/voprf-ts";

import { suite } from "./constants";
import { generatePrivateKey } from "./utils";
import { writeFile } from "fs/promises";

void (async () => {
  const privateKey = await generatePrivateKey();
  const publicKey = generatePublicKey(suite, privateKey);
  await writeFile("public_key.txt", Buffer.from(publicKey).toString("base64"));
  console.log("Share public_key.txt with client");
})();
