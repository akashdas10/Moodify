import {
  FaceLandmarker,
  FilesetResolver
} from "@mediapipe/tasks-vision"

export const init = async ({ landmarkerRef, videoRef, streamRef }) => {
  if (!videoRef?.current || !navigator.mediaDevices?.getUserMedia) {
    return undefined;
  }

  const video = videoRef.current;
  let landmarker;
  let stream;
  try {
    const vision = await FilesetResolver.forVisionTasks(
      "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
    );

    landmarker = await FaceLandmarker.createFromOptions(vision, {
      baseOptions: {
        modelAssetPath:
          "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",
      },
      outputFaceBlendshapes: true,
      runningMode: "VIDEO",
      numFaces: 1,
    });
    landmarkerRef.current = landmarker;

    stream = await navigator.mediaDevices.getUserMedia({ video: true });
    streamRef.current = stream;

    video.srcObject = stream;
    video.muted = true;
    await video.play().catch(() => {});

    return () => {
      landmarker.close();
      stream.getTracks().forEach((track) => track.stop());
      if (video.srcObject === stream) video.srcObject = null;
      if (landmarkerRef.current === landmarker) landmarkerRef.current = null;
      if (streamRef.current === stream) streamRef.current = null;
    };
  } catch (error) {
    landmarker?.close();
    stream?.getTracks().forEach((track) => track.stop());
    if (landmarkerRef.current === landmarker) landmarkerRef.current = null;
    if (streamRef.current === stream) streamRef.current = null;
    console.error("Failed to initialize face expression detector:", error);
    return undefined;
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

    let currentExpression = null;

    if (smileLeft > 0.3 && smileRight > 0.3) {
      currentExpression = "happy";
    } else if (jawOpen > 0.2 && browUp > 0.2) {
      currentExpression = "surprised";
    } else if (frownLeft > 0.005 && frownRight > 0.005) {
      currentExpression = "sad";
    }

    setExpression(currentExpression || "neutral");
    return currentExpression;
  } catch (error) {
    console.error("Face detection failed:", error);
    return null;
  }
};