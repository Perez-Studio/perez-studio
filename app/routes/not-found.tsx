// Every address no other route matches. Throwing here, rather than matching
// nothing, lets the root loader run, so the error page keeps the chosen mode.
export function loader() {
  throw new Response(null, { status: 404 });
}

export default function NotFound() {
  return null;
}
