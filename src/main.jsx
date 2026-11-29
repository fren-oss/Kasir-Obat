import { createRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";
import App from "./App";
import "./styles.css";

// Register service worker for PWA with auto-update
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then((registration) => {
        console.log('SW registered:', registration);
        
        // Check for updates every 60 seconds
        setInterval(() => {
          registration.update();
        }, 60000);
        
        // Detect when new service worker is waiting
        registration.addEventListener('updatefound', () => {
          const newWorker = registration.installing;
          console.log('New service worker found, installing...');
          
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              // New service worker is ready
              console.log('New service worker installed, reloading...');
              // Auto-reload to activate new version
              window.location.reload();
            }
          });
        });
      })
      .catch((error) => {
        console.log('SW registration failed:', error);
      });
  });
  
  // Listen for controller change (new service worker activated)
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    console.log('Service worker controller changed, reloading...');
    window.location.reload();
  });
}

// Global error handler
window.addEventListener('error', (event) => {
  console.error('Global error:', event.error);
});

window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled promise rejection:', event.reason);
});

// Render app with error boundary
try {
  const root = document.getElementById("root");
  if (!root) {
    throw new Error('Root element not found');
  }
  
  createRoot(root).render(
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>,
  );
} catch (error) {
  console.error('Failed to render app:', error);
  const loading = document.getElementById('loading');
  if (loading) loading.remove();
  
  document.body.innerHTML = `
    <div style="padding: 40px; text-align: center; font-family: system-ui; background: linear-gradient(135deg, #8dac16, #587aa5); min-height: 100vh; display: flex; align-items: center; justify-content: center; color: white;">
      <div>
        <h1 style="margin-bottom: 20px;">⚠️ Gagal Memuat Aplikasi</h1>
        <p style="margin-bottom: 30px;">Error: ${error.message}</p>
        <button onclick="location.reload()" style="padding: 12px 32px; font-size: 16px; cursor: pointer; background: white; border: none; border-radius: 8px; font-weight: 600;">
          Muat Ulang
        </button>
      </div>
    </div>
  `;
}
