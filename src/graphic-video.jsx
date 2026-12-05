import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Plyr from "plyr";
import "plyr/dist/plyr.css";
import "glightbox/dist/css/glightbox.min.css";
import "./gsapClient.js";
import "./index.css";
import "./creative-lightbox.css";
import GraphicVideoApp from "./GraphicVideoApp.jsx";

window.Plyr = Plyr;

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <GraphicVideoApp />
  </StrictMode>
);
