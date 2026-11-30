import "./App.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Navigate, Route, BrowserRouter as Router, Routes } from "react-router-dom";

import Layout from "./components/Layout";
import PassphrasePage from "./pages/PassphrasePage";
import PasswordPage from "./pages/PasswordPage";

createRoot(document.getElementById("root")!).render(
   <StrictMode>
      <Router>
         <Routes>
            <Route path="/" element={<Layout />}>
               <Route index element={<PasswordPage />} />
               <Route path="passphrase" element={<PassphrasePage />} />
               <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
         </Routes>
      </Router>
   </StrictMode>
);
