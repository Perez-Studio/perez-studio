import { data } from "react-router";
import { getEnv } from "../../server/env";
import { modeCookie, parseMode } from "../lib/mode";
import type { Route } from "./+types/mode";

// POST /mode saves the light, dark or auto choice from the footer.
export async function action({ request }: Route.ActionArgs) {
  const mode = parseMode((await request.formData()).get("mode"));
  const secure = getEnv().SITE_URL.startsWith("https://");
  return data({ mode }, { headers: { "Set-Cookie": modeCookie(mode, secure) } });
}

export function loader() {
  throw new Response(null, { status: 404 });
}
