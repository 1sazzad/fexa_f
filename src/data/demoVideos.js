import { MessageCircle, Users, Mic } from "lucide-react";
import { publicAsset } from "../config/assets";

// Add approved video files here when they are available.
export const VIDEO_CARDS = [
  {
    icon: MessageCircle,
    title: "AI Chat Agent",
    desc: "Automate customer conversations across all channels.",
    time: "02:15",
    number: "01",
  },
  {
    icon: Users,
    title: "AI Recruitment Agent",
    desc: "Find, screen and hire top talent faster with AI.",
    time: "01:28",
    number: "02",
  },
  {
    icon: Mic,
    title: "AI Voice Agent",
    src: publicAsset("videos/ecommerce.mp4"),
    poster: publicAsset("images/usecases/ecommerce.png"),
    playbackTitle: "AI Voice — E-commerce demo",
    desc: "Handle calls, answer questions and book appointments.",
    time: "02:02",
    number: "03",
  },
];

export const OVERVIEW_VIDEO = { title: "See All 3 Agents Together", time: "03:45" };
