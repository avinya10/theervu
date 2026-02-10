import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

try {
  const rootElement = document.getElementById('root');
  if (!rootElement) {
    throw new Error('Root element not found!');
  }

  console.log('Starting React app...');
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
  console.log('React app rendered successfully');
} catch (error) {
  console.error('Failed to render app:', error);
  const rootElement = document.getElementById('root');
  if (rootElement) {
    rootElement.innerHTML = `
      <div style="padding: 2rem; text-align: center; color: #ef4444;">
        <h1>Error Loading Application</h1>
        <p>${error instanceof Error ? error.message : 'Unknown error'}</p>
        <p style="margin-top: 1rem; font-size: 0.875rem; color: #6b7280;">
          Please check the browser console for more details.
        </p>
        <button 
          onclick="window.location.reload()" 
          style="margin-top: 1rem; padding: 0.5rem 1rem; background: #1e3a8a; color: white; border: none; border-radius: 0.5rem; cursor: pointer;"
        >
          Reload Page
        </button>
      </div>
    `;
  }
}