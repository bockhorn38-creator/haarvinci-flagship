import { createFileRoute } from "@tanstack/react-router";
import { Faden } from "@/components/faden";

export const Route = createFileRoute("/einblick")({
  component: Einblick,
  head: () => ({
    meta: [{ title: "HAARVINCI — Der Faden" }],
  }),
});

function Einblick() {
  return <Faden />;
}
