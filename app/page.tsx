import { Notebook } from "lucide-react";
import { WebSection } from "./components/section";
import { Input } from "@/components/ui/input";
import { Sidebar } from "./components/sidebar/sidebar";
import { Card } from "@/components/ui/card";
import { IntroductionSection } from "./components/contens/introduction";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const contents = [
  {
    label: "Introduction",
    value: "introduction",
    section: <IntroductionSection />,
  },
  {
    label: "pengalaman",
    value: "pengalaman",
    section: <IntroductionSection />,
  },
  { label: "Proyek", value: "projek", section: <h1>Test</h1> },
];

export default function Home() {
  return (
    <div className="w-fill  bg-zinc-50 font-sans dark:bg-black">
      <main className="grid grid-cols-1 lg:grid-cols-4 h-screen gap-8 items-center justify-between py-32 px-120 bg-white dark:bg-black sm:items-start">
        {/* <Sidebar image="/profile_picture.jpg" /> */}
        <Card className="col-span-1 lg:col-span-4 h-full items-end p-4">
          <Tabs defaultValue={"introduction"} className={"w-full"}>
            <TabsList>
              {contents.map((c) => (
                <TabsTrigger key={c.value} value={c.value}>
                  {c.label}
                </TabsTrigger>
              ))}
            </TabsList>
            {contents.map((c) => (
              <TabsContent key={c.value} value={c.value}>
                {c.section}
              </TabsContent>
            ))}
          </Tabs>
        </Card>
      </main>
    </div>
  );
}
