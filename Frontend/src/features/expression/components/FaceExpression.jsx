import { useEffect, useRef, useState } from "react";
import { detect, init } from "../utils/utils";

export default function FaceExpression({onClick = () => {}}) {

  const videoRef = useRef(null);
  const landmarkerRef = useRef(null);
  const streamRef = useRef(null);
  const [expression, setExpression] = useState("Detecting...");

  useEffect(() => {

    init({landmarkerRef, videoRef, streamRef});

    return () => {

      if (landmarkerRef.current) {
        landmarkerRef.current.close();
      }

      if (videoRef.current?.srcObject) {
        videoRef.current.srcObject
          .getTracks()
          .forEach(track => track.stop());
      }

    };

  }, []);

  async function handleClick(){
    const expression = detect({ landmarkerRef, videoRef, setExpression })
    onClick(expression)
  }

  return (
    <div className="w-full p-4 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl h-full flex flex-col">
      
      {/* Title */}
      <h2 className="text-lg font-semibold text-white text-center mb-3">
        Expression Detector 😊
      </h2>

      {/* Video Container */}
      <div className="relative mb-3 rounded-lg overflow-hidden border border-white/20 flex-1">
        <video
          ref={videoRef}
          className="w-full h-full object-cover bg-gray-900"
          playsInline
        />
      </div>

      {/* Expression Display */}
      <div className="mb-3 p-3 rounded-lg bg-blue-500/20 border border-blue-400/30">
        <p className="text-gray-300 text-xs mb-1">Current Expression:</p>
        <h3 className="text-lg font-bold text-blue-300 text-center">{expression}</h3>
      </div>

      {/* Button */}
      <button
        onClick={handleClick}
        className="w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition font-medium text-white text-sm shadow-lg hover:shadow-blue-500/50"
      >
        🔍 Detect Expression
      </button>
    </div>
  );
}