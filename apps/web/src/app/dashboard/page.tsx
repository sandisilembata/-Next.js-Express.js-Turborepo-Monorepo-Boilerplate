import type { Metadata } from "next";

import { ContactCenterDashboard } from "@/components/widgets/ContactCenterDashboard";

export const metadata: Metadata = {
  title: "Contact Center Dashboard | Dialpad",
  description:
    "Live overview of customer conversations, service levels, agent availability, and AI-powered insights."
};

export default function DashboardPage() {
  return <ContactCenterDashboard />;
}
