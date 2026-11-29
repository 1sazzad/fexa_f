import Button from "./Button";
import DesignButton from "../ui/Button";
import { SALES_URL, TRIAL_URL } from "../../config/routes";

export default function SalesButton({ trial = false, design = false, variant = "primary", children, className = "", ...props }) {
  const href = trial ? TRIAL_URL : SALES_URL;
  const Control = design ? DesignButton : Button;
  const styleProps = design ? { variant } : {};
  // Keep unavailable sales actions honest until real URLs are configured.
  return (
    <Control {...props} {...styleProps} href={href || undefined} disabled={!href}
      className={className + (!href && !design ? " cursor-not-allowed opacity-60" : "")}
      title={!href ? "Not available yet" : undefined}>
      {href ? children : trial ? "Free trial coming soon" : "Demo booking coming soon"}
    </Control>
  );
}
