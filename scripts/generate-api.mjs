import { writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import openapiTS, { astToString, COMMENT_HEADER } from "openapi-typescript";

const DEFAULT_SCHEMA =
  "../server-minimal/contracts/openapi/stackduel-api.json";
const OUTPUT = "shared/api/generated/stackduel-api.d.ts";

const schema = process.env.OPENAPI_SCHEMA || DEFAULT_SCHEMA;
const source = /^https?:\/\//.test(schema)
  ? new URL(schema)
  : pathToFileURL(schema);

const types = await openapiTS(source);
await writeFile(OUTPUT, COMMENT_HEADER + astToString(types));
console.log(`Generated ${OUTPUT} from ${schema}`);
