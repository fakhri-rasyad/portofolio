import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    name: "I-Core Telehealth",
    category: "Healthcare",
    image: "/screenshot/telehealth.png",
    role: "Full Stack Developer",
    period: "2026 - Present",
    description:
      "Sistem telehealth untuk pemantauan pertumbuhan dan kondisi kesehatan bayi BBLR setelah keluar dari rumah sakit. Sistem mendukung pencatatan kelahiran, riwayat perawatan, kepulangan, dan kunjungan tindak lanjut.",
    contributions: [
      "Mengembangkan REST API menggunakan Golang dan Fiber.",
      "Membangun antarmuka web menggunakan Next.js dan TypeScript.",
      "Mengimplementasikan perhitungan pertumbuhan bayi berdasarkan standar Fenton dan WHO.",
      "Mengembangkan akses sistem berdasarkan peran pengguna.",
    ],
    technologies: [
      "Go",
      "Fiber",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "GORM",
    ],
    github: "https://github.com/fakhri-rasyad/I-Core_Telehealth-System",
    demo: null,
  },
  {
    name: "Hemonitoring",
    category: "Healthcare",
    image: "/screenshot/hemonitoring.png",
    role: "Full Stack Developer",
    period: "2026",
    description:
      "Sistem informasi untuk mendukung pengelolaan jadwal, data pasien, rekam medis, dan pencatatan hasil pemeriksaan kesehatan.",
    contributions: [
      "Mengembangkan backend dan REST API menggunakan Golang.",
      "Membangun antarmuka web menggunakan Next.js.",
      "Mengelola basis data PostgreSQL.",
      "Melakukan deployment aplikasi menggunakan Docker pada VPS.",
    ],
    technologies: ["Go", "Next.js", "PostgreSQL", "Docker"],
    github:
      "https://github.com/fakhri-rasyad/sistem_monitoring_dan_pemeriksaan_darah",
    demo: null,
  },
  {
    name: "AI-WISE",
    category: "Internet of Things",
    image: "/screenshot/aiwise.png",
    role: "Backend Developer",
    period: "2026",
    description:
      "Sistem monitoring keselamatan dan kesehatan kerja (K3) berbasis IoT untuk menerima, memproses, dan menyimpan data telemetri perangkat secara real-time.",
    contributions: [
      "Mengembangkan backend menggunakan Golang dan Fiber.",
      "Mengintegrasikan komunikasi perangkat melalui MQTT dan Mosquitto.",
      "Mengelola penyimpanan data telemetri menggunakan TimescaleDB.",
      "Mengimplementasikan pemrosesan data secara asynchronous dan batch insert.",
      "Mendukung komunikasi real-time melalui WebSocket.",
    ],
    technologies: [
      "Go",
      "Fiber",
      "MQTT",
      "Mosquitto",
      "TimescaleDB",
      "WebSocket",
      "Docker",
    ],
    github: "https://github.com/NurhalizaSulthan/ai-wise-frontend-backend",
    demo: null,
  },
  {
    name: "Ecoprint IoT Automation",
    category: "Internet of Things",
    image: "/screenshot/ecoprint.jpg",
    role: "Backend Developer",
    period: "2025",
    description:
      "Backend untuk sistem otomasi Ecoprint yang mengintegrasikan perangkat IoT, sensor, dan aplikasi mobile dalam proses pemantauan dan pertukaran data.",
    contributions: [
      "Mengembangkan REST API menggunakan FastAPI.",
      "Mengimplementasikan komunikasi real-time menggunakan WebSocket.",
      "Mengintegrasikan perangkat ESP32 melalui MQTT.",
      "Mengelola data sensor menggunakan PostgreSQL.",
      "Melakukan pengujian dan deployment pada Raspberry Pi.",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "MQTT",
      "WebSocket",
      "ESP32",
      "Raspberry Pi",
    ],
    github:
      "https://github.com/fakhri-rasyad/ecoprint_development_render_website",
    demo: null,
  },
];

export function ProjectsSection() {
  return (
    <section className="flex min-w-0 flex-col gap-6">
      <div className="space-y-1">
        <h2 className="text-xl font-semibold">Proyek</h2>
        <p className="text-sm text-muted-foreground">
          Beberapa aplikasi dan sistem yang pernah saya kembangkan dalam bidang
          web development, backend, dan IoT.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {projects.map((project) => (
          <Card
            key={project.name}
            className="group flex min-w-0 flex-col gap-4 overflow-hidden p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
          >
            <div className="relative aspect-[20/9] w-full overflow-hidden rounded-lg bg-muted">
              <Image
                src={project.image}
                alt={`${project.name} application screenshot`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge variant="secondary">{project.category}</Badge>
              <span className="text-xs text-muted-foreground">
                {project.period}
              </span>
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-semibold transition-colors group-hover:text-primary">
                {project.name}
              </h3>
              <p className="text-sm text-muted-foreground">{project.role}</p>
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>

            <div className="space-y-2">
              <h4 className="text-sm font-semibold">Kontribusi</h4>
              <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                {project.contributions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-semibold">Teknologi</h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <Badge
                    key={technology}
                    variant="outline"
                    className="font-normal"
                  >
                    {technology}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="mt-auto flex flex-wrap gap-2 border-t pt-3">
              {project.github && (
                <Button size="sm" variant="outline">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg"
                      alt=""
                      className="mr-2 h-4 w-4 inline"
                    />
                    Source Code
                  </a>
                </Button>
              )}

              {project.demo && (
                <Button size="sm" variant="outline">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Live Demo
                  </a>
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
