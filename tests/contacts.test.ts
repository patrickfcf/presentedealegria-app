import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { supportEmail } from "../shared/seo";

it("keeps the public support channel and one-time code in the Supabase template", () => {
  const html = readFileSync("supabase/templates/magic-link.html", "utf8");
  expect(html).toContain("{{ .Token }}");
  expect(html).toContain(`href="mailto:${supportEmail}"`);
  expect(html).toContain(`>${supportEmail}</a`);
  expect(html.match(/[a-z]+@presentedealegria\.app/g)).toEqual([
    supportEmail,
    supportEmail,
  ]);
});
