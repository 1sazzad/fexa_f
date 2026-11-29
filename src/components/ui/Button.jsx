import { Link } from "react-router-dom";

export default function Button({ variant = "primary", to, href, disabled = false, type = "button", className = "", children, ...props }) {
  const shared = { ...props, className: `fx-button ${className}`, "data-variant": variant };
  // Disabled navigation uses a native button to prevent accidental activation.
  if (!disabled && to) return <Link {...shared} to={to}>{children}</Link>;
  if (!disabled && href) return <a {...shared} href={href}>{children}</a>;
  return <button {...shared} type={type} disabled={disabled}>{children}</button>;
}
