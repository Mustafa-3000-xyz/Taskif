import { BrowserRouter } from 'react-router-dom';
import { createRoot } from 'react-dom/client';
import { RecoilRoot } from 'recoil';
import App from "../src/App";

import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "../node_modules/bootstrap/dist/js/bootstrap.min.js";
import '@fortawesome/fontawesome-free/css/all.min.css';
import './index.css';
// ============================================ //

createRoot(document.getElementById('root')).render(
  <BrowserRouter >
    <RecoilRoot>
      <App />
    </RecoilRoot>
  </BrowserRouter>
)