import { TRIAL_URL } from "../config/routes";

export const FAQS = [
  { question: "What is Fexa Agent?", answer: "Fexa Agent brings together AI-assisted customer conversations, voice workflows and recruitment tools." },
  { question: "Do I need technical knowledge to get started?", answer: "The intended experience is a guided setup. Specific configuration requirements depend on the agent and integrations you use." },
  { question: "Which platforms does it support?", answer: "Explore the integrations section for the platforms shown in Fexa's product previews. Confirm availability before connecting a business account." },
  { question: "Can I try Fexa Agent for free?", answer: TRIAL_URL ? "Use the Start Free Trial link to review the available trial options." : "Free trial registration is not available on this website yet." },
  { question: "How is my data protected?", answer: "Published security and data-handling details are not available yet. Avoid submitting sensitive information through product previews." },
];
