import { Grid2X2, Network, Workflow, MessageSquare, Headphones, Users } from "lucide-react";
import { ROUTES } from "./routes";

// Share destinations across desktop and mobile navigation.
export const NAV_LINKS = [
  { label: "Solutions", to: ROUTES.solutions },
  { label: "Features", to: ROUTES.features },
  { label: "Integrations", to: ROUTES.integrations },
  { label: "Pricing" },
  { label: "Learn", to: ROUTES.learn },
  { label: "FAQ", to: ROUTES.faq },
];

export const PLATFORM_GROUPS = [
  { title: "Platform", links: [
    { label: "Overview", to: ROUTES.home, icon: Grid2X2, description: "Measure, test, coach your AI agent at scale" },
    { label: "Playbooks", icon: Workflow, description: "Automate your complex SOPs with agentic AI" },
    { label: "Integrations", to: ROUTES.integrations, icon: Network, description: "Connect system to personalize across channels" },
  ] },
  { title: "AI agents", links: [
    { label: "AI Chat", to: ROUTES.chat, icon: MessageSquare, description: "Customer conversations" },
    { label: "AI Voice", to: ROUTES.voice, icon: Headphones, description: "Voice automation" },
    { label: "AI Recruiter", to: ROUTES.solutions, icon: Users, description: "Recruitment workflows" },
  ] },
];
