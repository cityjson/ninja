import { describe, expect, test } from "bun:test";
import { parseJsonText } from "./json.js";

describe("parseJsonText", () => {
  test("parses CityJSON documents with and without a UTF-8 BOM", () => {
    const text = '{"type":"CityJSON","version":"2.0","CityObjects":{},"vertices":[]}';
    expect(parseJsonText(text)).toEqual(JSON.parse(text));
    expect(parseJsonText("\uFEFF" + text)).toEqual(JSON.parse(text));
  });
});
