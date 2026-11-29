import { Link } from "react-router-dom";
import { Bot } from "lucide-react";
import { ROUTES } from "../../config/routes";

const GROUPS = [
  { title: "Product", links: [["AI Chat", ROUTES.chat], ["AI Voice", ROUTES.voice], ["AI Solutions", ROUTES.solutions]] },
  { title: "Resources", links: [["Integrations", ROUTES.integrations], ["Frequently asked questions", ROUTES.faq]] },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white pt-14">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-6 pb-10 sm:grid-cols-4">
        <div className="col-span-2">
          <Link to={ROUTES.home} className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-400 text-slate-950"><Bot size={14} /></span>
            <span className="text-base font-bold text-slate-900">Fexa Agent</span>
          </Link>
          <p className="mt-3 max-w-xs text-sm text-slate-600">AI agents for modern businesses. Automate. Engage. Grow.</p>
        </div>
        {/* Publish only destinations that are available. */}
        {GROUPS.map(({ title, links }) => (
          <div key={title}>
            <h2 className="mb-4 text-sm font-semibold text-slate-900">{title}</h2>
            <ul className="flex flex-col gap-2.5">
              {links.map(([label, to]) => (
                <li key={label}><Link to={to} className="text-sm text-slate-600 hover:text-emerald-700">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-slate-200 px-6 py-6 text-center text-xs text-slate-600">© {new Date().getFullYear()} Fexa Agent. All rights reserved.</div>
    </footer>
  );
}
