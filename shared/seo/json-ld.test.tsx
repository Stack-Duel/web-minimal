import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { JsonLd } from "./json-ld";

describe("JsonLd", () => {
  it("keeps hostile text inside the data", () => {
    const name = 'Two Sum</script><script>alert("hi")</script>';
    const html = renderToString(<JsonLd data={{ name }} />);
    const json = html.slice(
      html.indexOf(">") + 1,
      html.lastIndexOf("</script>"),
    );

    expect(html.match(/<\/script>/g)).toHaveLength(1);
    expect(JSON.parse(json)).toMatchObject({ name });
  });
});
