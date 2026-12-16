import { Notebook } from "lucide-react";
import { WebSection } from "./components/section";
import { Input } from "@/components/ui/input";
import { Sidebar } from "./components/sidebar/sidebar";
import { Card } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="w-fill  bg-zinc-50 font-sans dark:bg-black">
      <main className="grid grid-cols-1 lg:grid-cols-4 h-screen gap-8 items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Sidebar image="/profile_picture.jpg" />
        <Card className="col-span-1 lg:col-span-3 h-full">
          <WebSection
            label="Awal"
            description="Deskripsi"
            icon={<Notebook />}
            children={<Input></Input>}
          />
        </Card>
      </main>
    </div>
  );
}
