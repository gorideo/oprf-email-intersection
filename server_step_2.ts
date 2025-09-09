import { EvaluationRequest, VOPRFServer } from "@cloudflare/voprf-ts";

import { suite } from "./constants";
import { generatePrivateKey } from "./utils";
import { readFile, writeFile } from "fs/promises";

void (async () => {
  const evaluationRequest = Buffer.from(
    await readFile("evaluation_request.txt", "utf-8"),
    "base64"
  );
  const privateKey = await generatePrivateKey();
  const server = new VOPRFServer(suite, privateKey);
  const evaluation = await server.blindEvaluate(
    EvaluationRequest.deserialize(suite, evaluationRequest)
  );
  await writeFile(
    "evaluation.txt",
    Buffer.from(evaluation.serialize()).toString("base64")
  );
  console.log("Share evaluation.txt with client");
})();
