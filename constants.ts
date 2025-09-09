import { Oprf } from "@cloudflare/voprf-ts";

export const suite = Oprf.Suite.P384_SHA384;

export const keyFileName = "./server_key.key";
