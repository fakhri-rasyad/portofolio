"use client";

import { Card } from "@/components/ui/card";
import { IntroductionSection } from "./components/contents/introduction";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TechStackSection } from "./components/contents/tech_stack";
import { ExperienceSection } from "./components/contents/pengelaman";
import { ProjectsSection } from "./components/contents/project";
import { useEffect, useState } from "react";

const contents = [
  {
    label: "Introduction",
    value: "introduction",
    section: <IntroductionSection />,
  },
  {
    label: "Tech Stack",
    value: "tech_stack",
    section: <TechStackSection />,
  },
  {
    label: "Pengalaman",
    value: "pengalaman",
    section: <ExperienceSection />,
  },
  {
    label: "Projek",
    value: "projek",
    section: <ProjectsSection />,
  },
];

export default function Home() {
  const [isMediumScreen, setIsMediumScreen] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");

    const handleChange = (event: MediaQueryListEvent) => {
      setIsMediumScreen(event.matches);
    };

    setIsMediumScreen(mediaQuery.matches);
    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  return (
    <div className="min-h-screen w-full bg-zinc-50 font-sans dark:bg-black">
      <main className="mx-auto flex min-h-screen w-full max-w-7xl items-start justify-center px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <Card className="w-full min-w-0 p-4 sm:p-6">
          <Tabs
            defaultValue="introduction"
            orientation={isMediumScreen ? "horizontal" : "vertical"}
            className={`w-full min-w-0 ${
              isMediumScreen ? "" : "flex flex-col"
            }`}
          >
            <TabsList
              className={`mb-4 h-auto gap-1 ${
                isMediumScreen
                  ? "w-full flex-row flex-wrap justify-start"
                  : "w-full flex-col items-stretch justify-start"
              }`}
            >
              {contents.map((c) => (
                <TabsTrigger key={c.value} value={c.value}>
                  {c.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {contents.map((c) => (
              <TabsContent
                key={c.value}
                value={c.value}
                className="mt-4 min-w-0"
              >
                {c.section}
              </TabsContent>
            ))}
          </Tabs>
        </Card>
      </main>
    </div>
  );
}
