// Keep supported destinations in one place.
export const ROUTES = {
  home: "/",
  chat: "/ai-chat",
  voice: "/ai-voice",
  voiceUseCase: "/ai-voice/use-cases/:slug",
  solutions: "/#solutions",
  features: "/#features",
  learn: "/#learn",
  integrations: "/#integrations",
  faq: "/#faq",
};

export const PRODUCT_ROUTES = {
  Chat: ROUTES.chat,
  Voice: ROUTES.voice,
};

export const SALES_URL = import.meta.env.VITE_DEMO_URL || "";
export const TRIAL_URL = import.meta.env.VITE_TRIAL_URL || "";

export const SIGN_IN_URL = import.meta.env.VITE_SIGN_IN_URL || "";
