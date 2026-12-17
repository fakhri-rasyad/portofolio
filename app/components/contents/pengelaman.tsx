import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BriefcaseBusiness, GraduationCap } from "lucide-react";

const experiences = [
  {
    role: "Backend Developer",
    company: "Program Hiliriset – Kemendiktisaintek",
    location: "Universitas Hasanuddin",
    period: "Oktober 2025 – Desember 2025",
    type: "Program Riset",
    icon: GraduationCap,
    description:
      "Mengembangkan backend untuk sistem otomasi Ecoprint berbasis IoT. Berfokus pada pengembangan REST API menggunakan FastAPI, komunikasi real-time melalui WebSocket, integrasi MQTT dengan ESP32, serta pengelolaan data sensor menggunakan PostgreSQL.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "MQTT",
      "WebSocket",
      "ESP32",
      "Raspberry Pi",
    ],
  },
  {
    role: "Mobile Developer",
    company: "PT Media Teknologi Celebes – Aerasea",
    location: "Makassar",
    period: "September 2024 – Agustus 2025",
    type: "Pengalaman Kerja",
    icon: BriefcaseBusiness,
    description:
      "Mengembangkan aplikasi mobile Aquanotes menggunakan Flutter untuk mendukung pemantauan kualitas air pada sektor akuakultur. Mengimplementasikan visualisasi data kualitas air seperti suhu, pH, dan salinitas, integrasi REST API, serta push notification.",
    technologies: ["Flutter", "Dart", "REST API", "BLoC", "GetIt"],
  },
];

export function ExperienceSection() {
  return (
    <section className="flex min-w-0 flex-col gap-6">
      <div className="space-y-1">
        <h2 className="text-xl font-semibold">Pengalaman</h2>
        <p className="text-sm text-muted-foreground">
          Pengalaman profesional dan keterlibatan dalam pengembangan perangkat
          lunak serta proyek teknologi.
        </p>
      </div>

      <div className="relative flex flex-col gap-6">
        {experiences.map((experience, index) => {
          const Icon = experience.icon;

          return (
            <div key={experience.company} className="relative pl-8">
              {/* Timeline line */}
              {index !== experiences.length - 1 && (
                <div className="absolute left-[11px] top-8 h-[calc(100%+1.5rem)] w-px bg-border" />
              )}

              {/* Timeline icon */}
              <div className="absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full border bg-background">
                <Icon className="h-3.5 w-3.5 text-muted-foreground" />
              </div>

              <Card className="min-w-0 gap-4 p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 space-y-1">
                    <h3 className="font-semibold">{experience.role}</h3>
                    <p className="text-sm font-medium">{experience.company}</p>
                    <p className="text-xs text-muted-foreground">
                      {experience.location}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                    <Badge variant="secondary">{experience.type}</Badge>
                    <span className="text-xs text-muted-foreground">
                      {experience.period}
                    </span>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  {experience.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {experience.technologies.map((technology) => (
                    <Badge
                      key={technology}
                      variant="outline"
                      className="font-normal"
                    >
                      {technology}
                    </Badge>
                  ))}
                </div>
              </Card>
            </div>
          );
        })}
      </div>
    </section>
  );
}
