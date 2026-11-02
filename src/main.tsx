import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import RouterProvider from './app/router';
import "./app/styles/globals.css";

createRoot(document.getElementById('root')!).render(

  <StrictMode>
    <RouterProvider />
  </StrictMode>,
);
