import { createElement as h } from "react";
import { renderToString } from "react-dom/server";
const evil = JSON.stringify({ name: 'Two Sum</script><script>alert(1)</script><!-- "&' });
const html = renderToString(h("div", null, h("script", { type: "application/ld+json" }, evil)));
console.log(html);
console.log("closing tags:", html.match(/<\/script>/gi).length, "| parses back:", JSON.parse(html.match(/ld\+json">([\s\S]*?)<\/script>/)[1]).name === JSON.parse(evil).name);
