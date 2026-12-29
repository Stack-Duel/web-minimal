import { afterEach } from "vitest";
import { fakeFetch, resetApi } from "./fake-api";

globalThis.fetch = fakeFetch;

afterEach(resetApi);
