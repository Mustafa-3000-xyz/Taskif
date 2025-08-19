import { BrowserRouter } from 'react-router-dom';
import { createRoot } from 'react-dom/client';
import { RecoilRoot, useRecoilState } from 'recoil';
import App from "../src/App";

import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "../node_modules/bootstrap/dist/js/bootstrap.min.js";
import '@fortawesome/fontawesome-free/css/all.min.css';
import './index.css';
import { ThemeProvider } from 'styled-components';
import User_Items_Atom from '../Atoms/User_Items_Atom.js';
// ============================================ //

createRoot(document.getElementById('root')).render(
  <BrowserRouter >
    <RecoilRoot>
      <App />
    </RecoilRoot>
  </BrowserRouter>
)