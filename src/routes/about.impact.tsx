import { createFileRoute, redirect } from "@tanstack/react-router";

// Our Impact moved under WHAT WE DO; keep old links working.
export const Route = createFileRoute("/about/impact")({
  beforeLoad: () => {
    throw redirect({ to: "/programs/impact", statusCode: 301 });
  },
});
