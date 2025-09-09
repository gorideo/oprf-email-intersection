import { VOPRFClient } from "@cloudflare/voprf-ts";
import { suite } from "./constants";
import { writeFile, readFile } from "fs/promises";
import { loadPublicKey, normalizeEmail } from "./utils";

void (async () => {
  const clientEmails = (await readFile("client_emails.txt", "utf-8"))
    .split("\n")
    .map(normalizeEmail);

  const publicKey = await loadPublicKey();
  const client = new VOPRFClient(suite, publicKey);

  const batch = clientEmails.map((email) => new TextEncoder().encode(email));
  const [finData, evalReq] = await client.blind(batch);
  await writeFile(
    "finalization_data.txt",
    Buffer.from(finData.serialize()).toString("base64")
  );
  await writeFile(
    "evaluation_request.txt",
    Buffer.from(evalReq.serialize()).toString("base64")
  );

  console.log("Share evaluation_request.txt with server");
})();
