import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import './index.css';
import { USERS } from './data/mockData';

console.log("=== ROOT STARTUP ===");
console.log("TEST ACCOUNTS FOR DEVELOPER:");
USERS.forEach(u => console.log(`Role: ${u.role} | Email: ${u.email} | Pass: ${u.password}`));
console.log("====================");

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);
