import Button from "./Button";
import { SALES_URL, TRIAL_URL } from "../../config/routes";

export default function SalesButton({ trial = false, children, className = "", ...props }) {
  const href = trial ? TRIAL_URL : SALES_URL;
  // Do not imply that an unconfigured sales flow can accept requests.
  if (!href) {
    return <Button {...props} disabled className={className + " cursor-not-allowed opacity-60"} title="Not available yet">{trial ? "Free trial coming soon" : "Demo booking coming soon"}</Button>;
  }
  return <Button {...props} href={href} className={className}>{children}</Button>;
}
