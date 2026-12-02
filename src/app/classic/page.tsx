import type { Metadata } from "next";
import HomePage from "@/components/HomePage";

export const metadata: Metadata = {
  title: "List view",
  alternates: { canonical: "/" },
};

export default function ClassicPage() {
  return <HomePage />;
}
