
import React from "react";
import "./VisualizationPanel.css";
import { useAtom } from "jotai";

import {
    batchArrayAtom,
    trainingProgressAtom,
    lossAtom,
    modelAtom,
    truncatedMobileNetAtom,
    epochsAtom,
    batchSizeAtom,
    learningRateAtom,
    hiddenUnitsAtom,
    stopTrainingAtom,
    imgSrcArrAtom,
    gameRunningAtom,
    predictionAtom,
} from "../GlobalState";





function VisualizationPanel() {

  const [imgSrcArr] = useAtom(imgSrcArrAtom);
  
  const predicted = "Left ←";

  const confidenceUp = 0.18;
  const confidenceDown = 0.11;
  const confidenceLeft = 0.67;
  const confidenceRight = 0.04;

  return (
    <div className="viz-panel">
      <h2>Interactive Visualization</h2>

      {/* A ：Training data display */}
      <div className="box">
        <h3>A. Dataset Viewer {imgSrcArr.length}</h3>
        <p>Up (↑): {} samples</p>
        <p>Down (↓): {} samples</p>
        <p>Left (←): 12 samples</p>
        <p>Right (→): 3 samples</p>
      </div>

      {/* B ：Prediction + confidence level */}
      <div className="box">
        <h3>B. Prediction Dashboard</h3>
        <p>
          <b>Predicted Direction:</b> {predicted}
        </p>

        <p>Up: {confidenceUp}</p>
        <p>Down: {confidenceDown}</p>
        <p>Left: {confidenceLeft}</p>
        <p>Right: {confidenceRight}</p>
      </div>

      {/* C ：Error samples */}
      <div className="box">
        <h3>C. Error Explorer</h3>
        <p>Example 1: Actual Up ↑ → Predicted Right → (blurry)</p>
        <p>Example 2: Actual Right → → Predicted Left ← (dark)</p>
      </div>
    </div>
  );
}

export default VisualizationPanel;
