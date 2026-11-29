import { lazy, Suspense } from "react";
import { HashRouter, Routes, Route, useParams } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import HomePage from "./pages/HomePage";
const AIChatPage = lazy(() => import("./components/pages/AIChatPage"));
const AIVoicePage = lazy(() => import("./components/ai-voice/AIVoicePage"));
const UseCaseDetail = lazy(() => import("./components/ai-voice/components/UseCaseDetail"));
import TestimonialsSection from "./components/sections/TestimonialsSection";
import FaqSection from "./components/sections/FaqSection";
import FinalCta from "./components/sections/FinalCta";
import Footer from "./components/sections/Footer";
import NotFoundPage from "./pages/NotFoundPage";
import RouteScroll from "./components/common/RouteScroll";
import { ROUTES } from "./config/routes";
import "./styles/animations.css";

function ChatPage() {
  return (
    <>
      <AIChatPage />
      <TestimonialsSection />
      <FaqSection />
      <FinalCta />
      <Footer />
    </>
  );
}

function VoiceUseCasePage() {
  const { slug } = useParams();
  return <UseCaseDetail slug={slug} />;
}

export default function App() {
  return (
    <HashRouter>
      <div className="min-h-screen bg-white font-sans text-slate-900 antialiased">
        <Navbar />
        <Suspense fallback={<div className="mx-auto flex min-h-[55vh] items-center justify-center px-6 pt-28 text-slate-600" role="status">Loading page…</div>}>
        <RouteScroll />
        <Routes>
          <Route path={ROUTES.home} element={<HomePage />} />
          <Route path={ROUTES.chat} element={<ChatPage />} />
          <Route path={ROUTES.voice} element={<AIVoicePage />} />
          <Route path={ROUTES.voiceUseCase} element={<VoiceUseCasePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        </Suspense>
      </div>
    </HashRouter>
  );
}
