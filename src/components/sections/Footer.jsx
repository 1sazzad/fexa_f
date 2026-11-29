import { Link } from "react-router-dom";
import { Bot } from "lucide-react";
import FacebookIcon from "../icons/FacebookIcon";
import LinkedinIcon from "../icons/LinkedinIcon";
import TwitterIcon from "../icons/TwitterIcon";
import YoutubeIcon from "../icons/YoutubeIcon";
import { ROUTES } from "../../config/routes";

const GROUPS = [
  { title: "Product", links: [["AI Chat", ROUTES.chat], ["AI Recruiter", ROUTES.solutions], ["AI Voice", ROUTES.voice], ["AI Solutions", ROUTES.solutions], ["Integrations", ROUTES.integrations]] },
  { title: "Company", links: [["About"], ["Careers"], ["Blog"], ["Contact"]] },
  { title: "Resources", links: [["Help Center"], ["Documentation"], ["Case Studies"], ["Pricing"], ["Frequently asked questions", ROUTES.faq]] },
];
const SOCIALS = [
  { label: "LinkedIn", icon: LinkedinIcon }, { label: "Facebook", icon: FacebookIcon },
  { label: "Twitter", icon: TwitterIcon }, { label: "YouTube", icon: YoutubeIcon },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 pt-14">
      <div className="fx-container grid grid-cols-2 gap-8 pb-10 md:grid-cols-4">
        <div className="col-span-2 md:col-span-1">
          <Link to={ROUTES.home} className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-400 text-slate-950"><Bot size={14} /></span>
            <span className="text-base font-bold text-slate-900">Fexa Agent</span>
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-600">AI agents for modern businesses. Automate. Engage. Grow.</p>
          <div className="mt-4 flex flex-wrap gap-2 text-slate-600">
            {SOCIALS.map(({ label, icon: Icon }) => (
              <span key={label} className="fx-footer-social" role="img" aria-label={label + " — link not configured"} title={label + " — link not configured"}><Icon size={16} /></span>
            ))}
          </div>
        </div>
        {GROUPS.map(({ title, links }) => (
          <div key={title}>
            <h2 className="mb-3 text-sm font-semibold text-slate-900">{title}</h2>
            <ul className="grid gap-1">
              {links.map(([label, to]) => (
                <li key={label}>{to ? <Link to={to} className="fx-footer-link">{label}</Link> :
                  <span className="fx-footer-link" aria-disabled="true" title="Link not configured">{label}</span>}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10 px-6 py-6 text-center text-xs text-slate-600">© 2026 Fexa Agent. All rights reserved.</div>
    </footer>
  );
}
