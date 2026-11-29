export default function Container({ as: Tag = "div", className = "", children, ...props }) {
  return <Tag className={`fx-container ${className}`} {...props}>{children}</Tag>;
}
