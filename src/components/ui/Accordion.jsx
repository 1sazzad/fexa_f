import { useId, useState } from "react";
import { Minus, Plus } from "lucide-react";

export default function Accordion({ items, defaultOpen = null }) {
  const id = useId();
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="fx-accordion">
      {items.map(({ question, answer }, index) => {
        const expanded = open === index;
        const triggerId = `${id}-trigger-${index}`;
        const panelId = `${id}-panel-${index}`;
        return (
          <div key={question} className="fx-accordion-item" data-open={expanded}>
            <h3>
              <button type="button" id={triggerId} aria-expanded={expanded} aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : index)}>
                {question}{expanded ? <Minus size={18} aria-hidden="true" /> : <Plus size={18} aria-hidden="true" />}
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={triggerId} hidden={!expanded} className="fx-accordion-answer">
              {answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
