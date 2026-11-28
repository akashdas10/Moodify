import {
  FaceLandmarker,
  FilesetResolver
} from "@mediapipe/tasks-vision"

export const init = async ({ landmarkerRef, videoRef, streamRef }) => {
  if (!videoRef?.current || !navigator.mediaDevices?.getUserMedia) {
    return;
  }

  try {
    const vision = await FilesetResolver.forVisionTasks(
      "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
    );

    landmarkerRef.current = await FaceLandmarker.createFromOptions(vision, {
      baseOptions: {
        modelAssetPath:
          "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",
      },
      outputFaceBlendshapes: true,
      runningMode: "VIDEO",
      numFaces: 1,
    });

    streamRef.current = await navigator.mediaDevices.getUserMedia({ video: true });

    if (videoRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.muted = true;
      await videoRef.current.play().catch(() => {});
    }
  } catch (error) {
    console.error("Failed to initialize face expression detector:", error);
  }
};

export const detect = ({ landmarkerRef, videoRef, setExpression }) => {
  if (!landmarkerRef.current || !videoRef.current) return null;

  try {
    const results = landmarkerRef.current.detectForVideo(
      videoRef.current,
      performance.now()
    );

    if (!results?.faceBlendshapes?.length) return null;

    const blendshapes = results.faceBlendshapes[0].categories;

    const getScore = (name) =>
      blendshapes.find((b) => b.categoryName === name)?.score || 0;

    const smileLeft = getScore("mouthSmileLeft");
    const smileRight = getScore("mouthSmileRight");
    const jawOpen = getScore("jawOpen");
    const browUp = getScore("browInnerUp");
    const frownLeft = getScore("mouthFrownLeft");
    const frownRight = getScore("mouthFrownRight");

    let currentExpression = "Neutral";

    if (smileLeft > 0.3 && smileRight > 0.3) {
      currentExpression = "happy";
    } else if (jawOpen > 0.2 && browUp > 0.2) {
      currentExpression = "surprised";
    } else if (frownLeft > 0.005 && frownRight > 0.005) {
      currentExpression = "sad";
    }

    setExpression(currentExpression);
    return currentExpression;
  } catch (error) {
    console.error("Face detection failed:", error);
    return null;
  }
};