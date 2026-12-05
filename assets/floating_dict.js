function initKvWidget() { 
    if (document.getElementById('kv-widget-btn')) return; 
    // Avoid duplicate buttons 
    // 1. Create the floating button 
    const btn = document.createElement('div'); btn.id = 'kv-widget-btn'; btn.innerHTML = '🔍 Kouri-Vini Dict'; btn.style.cssText = ` position: fixed; bottom: 20px; right: 20px; background: #0284c7; color: #ffffff; padding: 12px 18px; border-radius: 30px; cursor: pointer; font-weight: bold; box-shadow: 0 4px 12px rgba(0,0,0,0.3); z-index: 9999; font-family: sans-serif; `;
     // 2. Create the pop-up modal overlay 
     const modal = document.createElement('div'); modal.id = 'kv-modal'; modal.style.cssText = ` display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.6); z-index: 10000; `; modal.innerHTML = ` <div>   </div> `; 
     // 3. Open modal on button click 
     btn.onclick = () => { modal.style.display = 'block'; }; 
     // 4. Attach to body 
     document.body.appendChild(btn); document.body.appendChild(modal); } 
     // Run immediately if DOM is ready, or wait for event 
     if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', initKvWidget); } else { initKvWidget(); }