import { VOPRFServer } from "@cloudflare/voprf-ts";

import { suite } from "./constants";
import { generatePrivateKey, normalizeEmail } from "./utils";
import { readFile, writeFile } from "fs/promises";

void (async () => {
  const serverEmails = (await readFile("server_emails.txt", "utf-8"))
    .split("\n")
    .map(normalizeEmail);
  const privateKey = await generatePrivateKey();
  const server = new VOPRFServer(suite, privateKey);
  const serverEmailTokens = await Promise.all(
    serverEmails.map((email) =>
      server
        .evaluate(new TextEncoder().encode(email))
        .then((t) => Buffer.from(t).toString("base64"))
    )
  );
  const serverEmailTokenSet = new Set(serverEmailTokens);

  const clientEmailTokens = await readFile("client_tokens.txt", "utf-8");
  const clientEmailTokenList = clientEmailTokens.split("\n");

  const intersection = clientEmailTokenList.filter((t) =>
    serverEmailTokenSet.has(t)
  );

  await writeFile("intersection.txt", intersection.join("\n"));
})();
