import { Link } from "react-router-dom";

const base = "premium-button inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-all duration-300 active:scale-95";

export default function Button({ children, className = "", to, href, type = "button", ...props }) {
  const classes = base + " " + className;
  // Use links for navigation and buttons for actions.
  if (to) return <Link to={to} className={classes} {...props}>{children}</Link>;
  if (href) return <a href={href} className={classes} {...props}>{children}</a>;
  return <button type={type} className={classes} {...props}>{children}</button>;
}
