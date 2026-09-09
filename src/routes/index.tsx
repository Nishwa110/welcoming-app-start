import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Meet Your AI Manager | Munafah" },
      {
        name: "description",
        content:
          "A quick guided intro to Munafah, your AI manager for tracking profit and growing your business.",
      },
      { property: "og:title", content: "Meet Your AI Manager | Munafah" },
      {
        property: "og:description",
        content:
          "A quick guided intro to Munafah, your AI manager for tracking profit and growing your business.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      src="/intro.html"
      title="Munafah intro"
      className="h-screen w-screen border-0"
    />
  );
}
