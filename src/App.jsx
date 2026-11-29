import { BrowserRouter, Routes, Route, useParams } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import HomePage from "./pages/HomePage";
import AIChatPage from "./components/pages/AIChatPage";
import AIVoicePage from "./components/ai-voice/AIVoicePage";
import UseCaseDetail from "./components/ai-voice/components/UseCaseDetail";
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
    <BrowserRouter>
      <RouteScroll />
      <div className="min-h-screen bg-white font-sans text-slate-900 antialiased">
        <Navbar />
        <Routes>
          <Route path={ROUTES.home} element={<HomePage />} />
          <Route path={ROUTES.chat} element={<ChatPage />} />
          <Route path={ROUTES.voice} element={<AIVoicePage />} />
          <Route path={ROUTES.voiceUseCase} element={<VoiceUseCasePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
