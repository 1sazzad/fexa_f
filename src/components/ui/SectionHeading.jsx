import { useId } from "react";

export default function SectionHeading({ as: Tag = "h2", eyebrow, title, accent, description, align = "center", size = "default", id }) {
  const generatedId = useId();
  return (
    <div className="fx-heading" data-align={align} data-size={size}>
      {eyebrow && <span className="fx-eyebrow">{eyebrow}</span>}
      <Tag className="fx-heading-title" id={id || generatedId}>
        {title}{accent && <strong>{accent}</strong>}
      </Tag>
      {description && <p className="fx-heading-description">{description}</p>}
    </div>
  );
}
