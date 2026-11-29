export default function Card({ as: Tag = "div", className = "", children, ...props }) {
  return <Tag className={`fx-card ${className}`} {...props}>{children}</Tag>;
}
