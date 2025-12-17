// 偵測環境並動態設定 API 路徑（開發時使用 /chat，生產環境使用 /api/chat）
const isDev = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
const API_BASE = isDev ? '' : '/api';

async function postJSON(path, body) {
  const url = `${API_BASE}${path}`;
  const res = await fetch(url, { 
    method: 'POST', 
    headers: { 'Content-Type': 'application/json' }, 
    body: JSON.stringify(body) 
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ${res.statusText}`);
  }
  return res.json();
}

// Contact Form
const contactForm = document.getElementById('contactForm');
const contactResult = document.getElementById('contactResult');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const fd = new FormData(contactForm);
  const payload = { 
    name: fd.get('name'), 
    email: fd.get('email'), 
    message: fd.get('message') 
  };
  
  contactResult.textContent = '傳送中...';
  contactResult.className = 'result-pending';
  
  try {
    const r = await postJSON('/contact', payload);
    contactResult.textContent = r.ok ? '✓ 已收到，謝謝您的聯絡！' : (r.error || '發生錯誤');
    contactResult.className = r.ok ? 'result-success' : 'result-error';
    if (r.ok) contactForm.reset();
  } catch (err) {
    contactResult.textContent = `✗ 失敗：${err.message}`;
    contactResult.className = 'result-error';
  }
});

// Chat Interface
const chatForm = document.getElementById('chatForm');
const chatWindow = document.getElementById('chatWindow');
const chatInput = document.getElementById('chatInput');

function appendChat(who, text, isError = false) {
  const el = document.createElement('div');
  el.className = `chat-msg chat-${who === '你' ? 'user' : 'bot'}${isError ? ' error' : ''}`;
  el.innerHTML = `<span class="chat-who">${who}:</span> <span class="chat-text">${escapeHtml(text)}</span>`;
  chatWindow.appendChild(el);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function escapeHtml(text) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
  return text.replace(/[&<>"']/g, m => map[m]);
}

let isChatLoading = false;

chatForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  if (isChatLoading) return;
  
  const message = chatInput.value.trim();
  if (!message) return;
  
  appendChat('你', message);
  chatInput.value = '';
  chatInput.focus();
  
  isChatLoading = true;
  const placeholderId = chatWindow.children.length; // 用於刪除佔位符
  appendChat('客服', '正在輸入...');
  
  try {
    const r = await postJSON('/chat', { message });
    const lastMsg = chatWindow.lastElementChild;
    if (lastMsg) lastMsg.remove(); // 刪除 "正在輸入..." 訊息
    appendChat('客服', r.reply || '抱歉，目前無法回覆。');
  } catch (err) {
    const lastMsg = chatWindow.lastElementChild;
    if (lastMsg) lastMsg.remove();
    appendChat('客服', `[連線失敗] ${err.message}`, true);
  } finally {
    isChatLoading = false;
  }
});
