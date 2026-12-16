"use client";

import { Field, FieldDescription, FieldTitle } from "@/components/ui/field";
import { Badge } from "@/components/ui/badge";
import { GitFork, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export interface SidebarProfileProp {
  image: string;
}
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

export function SidebarProfile({ image }: SidebarProfileProp) {
  return (
    <div className="flex flex-col items-center gap-4">
      <Field className="items-center text-center">
        <FieldTitle className="text-xl font-bold">Fakhri Rasyad</FieldTitle>

        <FieldDescription>Backend / Fullstack Developer</FieldDescription>

        <Badge variant="outline" className="mt-1">
          Open to Opportunities
        </Badge>

        <FieldDescription className="text-justify mt-3 leading-relaxed">
          Membangun sistem IoT, aplikasi web dan sistem backend yang
          berskalabilitas dengan teknologi modern
        </FieldDescription>
        <div className="flex items-center justify-center gap-4 w-full">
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
      </Field>
    </div>
  );
}
