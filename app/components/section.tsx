"use client";

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
} from "@/components/ui/field";
import { LucideIcon } from "lucide-react";

export interface WebSectionProps {
  label: string;
  description: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

export function WebSection({
  label,
  description,
  icon,
  children,
}: WebSectionProps) {
  return (
    <Field className="w-full">
      <FieldLabel>{label}</FieldLabel>
      <FieldDescription>{description}</FieldDescription>
      <FieldContent>{children}</FieldContent>
    </Field>
  );
}
