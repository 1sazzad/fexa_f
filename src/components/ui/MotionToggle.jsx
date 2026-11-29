import { Pause, Play } from "lucide-react";
import "./MotionToggle.css";

export default function MotionToggle({ paused, onToggle, label }) {
  return (
    <div className="fx-motion-controls">
      <button type="button" onClick={onToggle} className="fx-motion-toggle" aria-label={`${paused ? "Resume" : "Pause"} ${label}`}>
        {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
        {paused ? "Resume animation" : "Pause animation"}
      </button>
    </div>
  );
}
