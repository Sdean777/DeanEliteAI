(function() {
  'use strict';
  
  const WIDGET_ID = 'deanz-elite-ai-widget';
  const WIDGET_CONTAINER_ID = 'deanz-elite-ai-container';
  
  if (document.getElementById(WIDGET_CONTAINER_ID)) {
    console.warn('Dean\'z Elite AI widget is already loaded');
    return;
  }

  const container = document.createElement('div');
  container.id = WIDGET_CONTAINER_ID;
  document.body.appendChild(container);

  const styles = document.createElement('style');
  styles.textContent = `
    #${WIDGET_CONTAINER_ID} {
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 99999;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    }
    
    .deanz-widget-button {
      width: 56px;
      height: 56px;
      border-radius: 50%;
      background: linear-gradient(135deg, hsl(199, 89%, 48%), hsl(199, 89%, 58%));
      border: none;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3), 0 0 20px rgba(37, 158, 218, 0.5);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s ease;
    }
    
    .deanz-widget-button:hover {
      transform: scale(1.05);
      box-shadow: 0 6px 25px rgba(0, 0, 0, 0.4), 0 0 25px rgba(37, 158, 218, 0.7);
    }
    
    .deanz-widget-button svg {
      width: 28px;
      height: 28px;
      color: white;
    }
    
    .deanz-widget-chat {
      position: absolute;
      bottom: 72px;
      right: 0;
      width: 350px;
      height: 500px;
      background: hsl(222, 47%, 13%);
      border: 1px solid hsl(217, 33%, 20%);
      border-radius: 12px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
      display: none;
      flex-direction: column;
      overflow: hidden;
    }
    
    .deanz-widget-chat.open {
      display: flex;
      animation: slideUp 0.3s ease;
    }
    
    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    .deanz-widget-header {
      background: rgba(37, 158, 218, 0.1);
      padding: 12px;
      border-bottom: 1px solid hsl(217, 33%, 20%);
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: hsl(210, 40%, 98%);
    }
    
    .deanz-widget-header-title {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      font-weight: 500;
    }
    
    .deanz-widget-pulse {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: hsl(199, 89%, 48%);
      animation: pulse 2s infinite;
    }
    
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }
    
    .deanz-widget-close {
      background: transparent;
      border: none;
      color: hsl(215, 20%, 65%);
      cursor: pointer;
      padding: 4px;
      display: flex;
      align-items: center;
    }
    
    .deanz-widget-close:hover {
      color: hsl(210, 40%, 98%);
    }
    
    .deanz-widget-iframe {
      flex: 1;
      border: none;
      width: 100%;
    }
  `;
  document.head.appendChild(styles);

  const currentScript = document.currentScript || document.querySelector('script[src*="widget.js"]');
  const widgetHost = currentScript ? new URL(currentScript.src).origin : window.location.origin;

  const button = document.createElement('button');
  button.className = 'deanz-widget-button';
  button.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
    </svg>
  `;

  const chatWindow = document.createElement('div');
  chatWindow.className = 'deanz-widget-chat';
  chatWindow.innerHTML = `
    <div class="deanz-widget-header">
      <div class="deanz-widget-header-title">
        <div class="deanz-widget-pulse"></div>
        <span>Dean'z Assistant</span>
      </div>
      <button class="deanz-widget-close">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    </div>
    <iframe class="deanz-widget-iframe" src="${widgetHost}/?widget=true"></iframe>
  `;

  container.appendChild(chatWindow);
  container.appendChild(button);

  button.addEventListener('click', () => {
    chatWindow.classList.toggle('open');
  });

  chatWindow.querySelector('.deanz-widget-close').addEventListener('click', () => {
    chatWindow.classList.remove('open');
  });
})();
