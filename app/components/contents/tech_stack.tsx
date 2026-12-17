import { Card } from "@/components/ui/card";

const tools = [
  {
    category: "Programming Languages",
    items: [
      { label: "Go", icon: "go/go-original.svg" },
      { label: "Python", icon: "python/python-original.svg" },
      { label: "Dart", icon: "dart/dart-original.svg" },
      { label: "JavaScript", icon: "javascript/javascript-original.svg" },
      { label: "TypeScript", icon: "typescript/typescript-original.svg" },
    ],
  },
  {
    category: "Frameworks & Libraries",
    items: [
      { label: "Fiber", icon: null },
      { label: "FastAPI", icon: "fastapi/fastapi-original.svg" },
      { label: "Flutter", icon: "flutter/flutter-original.svg" },
      { label: "Next.js", icon: "nextjs/nextjs-original.svg" },
    ],
  },
  {
    category: "Databases",
    items: [
      { label: "PostgreSQL", icon: "postgresql/postgresql-original.svg" },
      { label: "TimescaleDB", icon: null },
    ],
  },
  {
    category: "Data Communication",
    items: [
      { label: "REST API", icon: null },
      { label: "MQTT", icon: null },
      { label: "Mosquitto", icon: null },
      { label: "WebSocket", icon: null },
    ],
  },
  {
    category: "Infrastructure & Deployment",
    items: [
      { label: "Docker", icon: "docker/docker-original.svg" },
      { label: "Linux", icon: "linux/linux-original.svg" },
      { label: "VPS", icon: null },
    ],
  },
  {
    category: "Development Tools",
    items: [{ label: "Git", icon: "git/git-original.svg" }],
  },
];

const DEVICON_BASE =
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/";

export function TechStackSection() {
  return (
    <section className="flex flex-col gap-6 min-w-0">
      <div className="space-y-1">
        <h2 className="text-xl font-semibold">Tech Stack</h2>
        <p className="text-sm text-muted-foreground">
          Teknologi dan alat yang aku gunakan untuk membangun sistem IoT,
          backend dan fullstack
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {tools.map((group) => (
          <Card
            key={group.category}
            className="min-w-0 p-4 flex flex-col gap-4"
          >
            <h3 className="font-semibold text-sm">{group.category}</h3>

            <div className="flex flex-wrap gap-2 min-w-0">
              {group.items.map((tool) => (
                <div
                  key={tool.label}
                  className="inline-flex max-w-full items-center gap-2 rounded-md border bg-muted/30 px-2.5 py-2"
                >
                  {tool.icon ? (
                    <img
                      src={`${DEVICON_BASE}${tool.icon}`}
                      alt=""
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0 object-contain"
                    />
                  ) : (
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-muted text-[10px] font-bold">
                      {tool.label.slice(0, 2).toUpperCase()}
                    </span>
                  )}

                  <span className="text-xs font-medium whitespace-nowrap">
                    {tool.label}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
