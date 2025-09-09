import { Evaluation, FinalizeData, VOPRFClient } from "@cloudflare/voprf-ts";
import { suite } from "./constants";
import { readFile } from "fs/promises";
import { loadPublicKey } from "./utils";
import { writeFile } from "fs/promises";

void (async () => {
  const publicKey = await loadPublicKey();

  const client = new VOPRFClient(suite, publicKey);

  const finalizationData = FinalizeData.deserialize(
    suite,
    Buffer.from(await readFile("finalization_data.txt", "utf-8"), "base64")
  );

  const evaluation = Evaluation.deserialize(
    suite,
    Buffer.from(await readFile("evaluation.txt", "utf-8"), "base64")
  );

  const result = await client.finalize(finalizationData, evaluation);
  await writeFile(
    "client_tokens.txt",
    result.map((r) => Buffer.from(r).toString("base64")).join("\n")
  );
  console.log("Client tokens written to client_tokens.txt");
})();
