import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mail, Phone, GitFork, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const Socials = [
  {
    label: "Email",
    href: "mailto:fakhri.rasyad.dev@gmail.com",
    icon: Mail,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/6285161918355",
    icon: Phone,
  },
  {
    label: "GitHub",
    href: "https://github.com/fakhri-rasyad",
    icon: GitFork,
  },
];

const tools = [
  {
    category: "Bahasa Pemrograman",
    items: [
      {
        label: "Go",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/go/go-original.svg",
      },
      {
        label: "Python",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
      },
      {
        label: "Dart",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-original.svg",
      },
      {
        label: "JavaScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
      },
      {
        label: "TypeScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
      },
    ],
  },
  {
    category: "Framework dan Library",
    items: [
      {
        label: "Fiber",
        icon: null,
      },
      {
        label: "FastAPI",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg",
      },
      {
        label: "Flutter",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg",
      },
      {
        label: "Next.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
      },
    ],
  },
  {
    category: "Basis Data",
    items: [
      {
        label: "PostgreSQL",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
      },
      {
        label: "TimescaleDB",
        icon: null,
      },
    ],
  },
  {
    category: "Komunikasi Data",
    items: [
      { label: "REST API", icon: null },
      { label: "MQTT", icon: null },
      { label: "Mosquitto", icon: null },
      { label: "WebSocket", icon: null },
    ],
  },
  {
    category: "Infrastruktur dan Deployment",
    items: [
      {
        label: "Docker",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
      },
      {
        label: "Linux",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg",
      },
      { label: "VPS", icon: null },
    ],
  },
  {
    category: "Perangkat Pengembangan",
    items: [
      {
        label: "Git",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
      },
    ],
  },
];

export function IntroductionSection() {
  return (
    <section id="home" className="px-6 md:px-12 py-16">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-10 items-center">
        <div className="md:col-span-3 flex flex-col gap-4">
          <p className="text-muted-foreground text-lg">Halo, namaku</p>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Fakhri Rasyad
          </h1>

          <h2 className="text-xl md:text-2xl font-semibold text-primary">
            Backend / Fullstack Developer
          </h2>

          <p className="text-muted-foreground leading-relaxed max-w-2xl">
            Aku adalah seorang Backend Developer dengan pengalaman mengembangkan
            aplikasi web, REST API, dan sistem berbasis IoT menggunakan Go dan
            Python. Berpengalaman dalam pengelolaan basis data PostgreSQL dan
            TimescaleDB, komunikasi data real-time menggunakan MQTT dan
            WebSocket, serta deployment aplikasi menggunakan Docker pada
            lingkungan server Linux. Memiliki pengalaman tambahan dalam
            pengembangan aplikasi mobile cross-platform menggunakan Flutter dan
            Dart.
          </p>

          <div className="flex flex-wrap gap-3 mt-2">
            <Button>
              <Link href="#projects">View Projects</Link>
            </Button>

            <Button variant="outline">
              <Link target="_blank" href="https://wa.me/6285161918355">
                Contact Me
              </Link>
            </Button>
          </div>

          <div className="flex items-center gap-3 mt-2">
            {Socials.map((social) => {
              const Icon = social.icon;

              return (
                <Button
                  key={social.label}
                  size="icon"
                  variant="outline"
                  className="rounded-full"
                >
                  <Link
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                </Button>
              );
            })}
          </div>
        </div>

        <div className="md:col-span-2 flex flex-col items-center gap-4">
          <Image
            className="rounded-2xl object-cover"
            src="/prof2.png"
            alt="Fakhri Rasyad"
            width={320}
            height={400}
            priority
          />

          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">
              Membangun sistem IoT, aplikasi web, dan backend yang skalabel
              dengan teknologi modern.
            </p>

            <Badge variant="outline">
              <MapPin size={14} />
              Makassar, Indonesia
            </Badge>
          </div>
        </div>
      </div>
    </section>
  );
}
