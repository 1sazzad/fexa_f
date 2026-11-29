import { useEffect, useId, useRef, useState } from "react";
import { X } from "lucide-react";
import "./VideoDialog.css";

export default function VideoDialog({ video, onClose }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, []);

  return (
    <dialog ref={dialogRef} className="fx-video-dialog" aria-labelledby={titleId}
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="fx-video-dialog-content">
        <div className="fx-video-dialog-header">
          <h2 id={titleId}>{video.playbackTitle || video.title}</h2>
          <button type="button" className="fx-video-close" onClick={onClose} aria-label="Close video" autoFocus><X size={22} /></button>
        </div>
        {video.src && !failed ? (
          <video src={video.src} poster={video.poster} controls playsInline preload="metadata"
            aria-label={video.playbackTitle || video.title} onError={() => setFailed(true)} />
        ) : (
          <p className="fx-video-message" role="status">{failed ? "The video could not load. Please try again later." : "This video is not available yet. Please check back when the demo has been uploaded."}</p>
        )}
      </div>
    </dialog>
  );
}
