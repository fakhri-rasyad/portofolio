"use client";
import Image from "next/image";

import { Card } from "@/components/ui/card";
import { SidebarProfile } from "./sidebar_profile";

export interface SidebarProp {
  image: string;
}

export function Sidebar({ image }: SidebarProp) {
  return (
    <Card className="p-8">
      <SidebarProfile image={image} />
    </Card>
  );
}
