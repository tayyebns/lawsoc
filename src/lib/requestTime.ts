import { connection } from "next/server";

// Date-sensitive server output must be rendered per request, never at build time.
export async function requestTime() {
  await connection();
  return Date.now();
}
