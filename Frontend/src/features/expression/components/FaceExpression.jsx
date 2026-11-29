import { useEffect, useRef, useState } from "react";
import { detect, init } from "../utils/utils";

export default function FaceExpression({onClick = () => {}}) {

  const videoRef = useRef(null);
  const landmarkerRef = useRef(null);
  const streamRef = useRef(null);
  const [expression, setExpression] = useState("Waiting to scan");

  useEffect(() => {
    let releaseCamera = () => {};
    let isUnmounted = false;

    init({landmarkerRef, videoRef, streamRef}).then((release) => {
      if (isUnmounted) {
        release?.();
      } else if (release) {
        releaseCamera = release;
      }
    });

    return () => {
      isUnmounted = true;
      releaseCamera();
    };

  }, []);

  async function handleClick(){
    const detectedExpression = detect({ landmarkerRef, videoRef, setExpression })
    if (detectedExpression) onClick(detectedExpression)
  }

  return (
    <div className="expression-card">
      <video
        ref={videoRef}
        className="expression-video"
        playsInline
        aria-label="Camera preview for mood detection"
      />
      <div className="expression-readout" aria-live="polite">
        <span className="expression-readout-label">Detected expression</span>
        <span className="expression-value">{expression}</span>
      </div>
      <button
        type="button"
        className="expression-button"
        onClick={handleClick}
      >
        Scan my mood
      </button>
    </div>
  );
}