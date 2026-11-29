import { Link } from "react-router-dom";
import { ROUTES } from "../config/routes";
import Footer from "../components/sections/Footer";

export default function NotFoundPage() {
  return (
    <>
      <main className="mx-auto max-w-xl px-6 pb-24 pt-40 text-center">
        <h1 className="text-4xl font-bold text-slate-900">Page not found</h1>
        <p className="my-5 text-slate-600">This page may have moved or is not available yet.</p>
        <Link className="premium-button inline-flex rounded-full px-6 py-3 text-sm font-semibold text-white" to={ROUTES.home}>Back to home</Link>
      </main>
      <Footer />
    </>
  );
}
