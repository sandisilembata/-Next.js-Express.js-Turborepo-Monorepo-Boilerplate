import type { Metadata } from "next";

import { ContactCenterDashboard } from "@/components/widgets/ContactCenterDashboard";

export const metadata: Metadata = {
  title: "Contact Center Dashboard | Dialpad",
  description: "Explore the Dialpad AI-native customer contact center dashboard demo."
};

export default function ContactCenterDemoPage() {
  return <ContactCenterDashboard />;
}
