import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./main.css";
import {ApplicationComponent} from './application/application.component';

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ApplicationComponent />
  </StrictMode>,
);
