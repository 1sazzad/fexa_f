import { useEffect, useState } from "react";

function TypewriterText({ text, speed = 120, deleteSpeed = 70, pause = 1800 }) {
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    // Respect reduced-motion preferences without hiding the headline.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer;

    if (!isDeleting && displayText === text) {
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, pause);
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false);
    } else {
      timer = setTimeout(() => {
        if (isDeleting) {
          setDisplayText((prev) => prev.slice(0, -1));
        } else {
          setDisplayText((prev) => text.slice(0, prev.length + 1));
        }
      }, isDeleting ? deleteSpeed : speed);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, text, speed, deleteSpeed, pause]);

  return (
    <span className="fx-typewriter" aria-label={text}>
      <span className="fx-typewriter-reserve" aria-hidden="true">{text}|</span>
      <span className="fx-typewriter-motion" aria-hidden="true">{displayText}<span className="typewriter-cursor">|</span></span>
      <span className="fx-typewriter-static" aria-hidden="true">{text}</span>
    </span>
  );
}

export default TypewriterText;