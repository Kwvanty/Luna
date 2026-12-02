(() => {
  const panel = document.getElementById('laPanel');
  const trigger = document.getElementById('laFab');
  const close = document.getElementById('laClose');
  const form = document.getElementById('laForm');
  const input = document.getElementById('laInput');
  const messages = document.getElementById('laMessages');
  const send = document.getElementById('laSend');
  if (!panel || !trigger || !form || !input || !messages || !send) return;

  const history = [];
  const addMessage = (text, role) => {
    const node = document.createElement('div');
    node.className = `la-msg ${role}`;
    node.textContent = text;
    messages.append(node);
    messages.scrollTop = messages.scrollHeight;
    return node;
  };
  const toggle = (opened) => {
    panel.hidden = !opened;
    trigger.setAttribute('aria-expanded', String(opened));
    if (opened) setTimeout(() => input.focus(), 80);
  };
  trigger.addEventListener('click', () => toggle(panel.hidden));
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && !panel.hidden) toggle(false); });
  document.addEventListener('pointerdown', (event) => {
    if (panel.hidden) return;
    if (!panel.contains(event.target) && !trigger.contains(event.target)) toggle(false);
  });
  close?.addEventListener('click', () => toggle(false));

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text || send.disabled) return;
    input.value = '';
    input.style.height = 'auto';
    addMessage(text, 'user');
    const previous = history.slice(-6);
    history.push({ role: 'user', content: text });
    send.disabled = true;
    const pending = addMessage('Подбираю ответ…', 'pending');
    try {
      const response = await fetch(window.lunaApiUrl('/api/bot/ask'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'omit',
        cache: 'no-store',
        referrerPolicy: 'no-referrer',
        body: JSON.stringify({ message: text, history: previous })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || `Ошибка ${response.status}`);
      pending.remove();
      const reply = String(data.reply || 'Не получилось подготовить ответ.').slice(0, 4000);
      addMessage(reply, 'bot');
      history.push({ role: 'assistant', content: reply });
    } catch (error) {
      pending.remove();
      addMessage(error.message || 'Помощник временно недоступен. Попробуйте позже.', 'bot');
    } finally {
      send.disabled = false;
      input.focus();
    }
  });
  input.addEventListener('input', () => {
    input.style.height = 'auto';
    input.style.height = `${Math.min(input.scrollHeight, 112)}px`;
  });
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      form.requestSubmit();
    }
  });
})();
