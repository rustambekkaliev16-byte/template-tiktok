{
  // ===== Заявки в Telegram =====
  // TG_TOKEN: токен бота от @BotFather. TG_CHAT: id чата, куда слать заявки.
  // Пока пусто, форма только показывает «Заявка принята» и никуда не отправляет.
  const TG_TOKEN = '';
  const TG_CHAT = '';

  const form = document.getElementById('leadForm');
  const done = document.getElementById('formDone');
  const err = document.getElementById('formErr');
  const name = document.getElementById('f-name');
  const phone = document.getElementById('f-phone');
  const submit = document.getElementById('f-submit');
  const again = document.getElementById('f-again');
  const doneText = document.getElementById('doneText');

  // Маска телефона Казахстана: +7 XXX XXX-XX-XX
  const fmt = (v) => {
    let d = v.replace(/\D/g, '');
    if (d.startsWith('8')) d = '7' + d.slice(1);
    if (!d.startsWith('7')) d = '7' + d;
    if (d.startsWith('78')) d = '7' + d.slice(2); // после +7 набрали 8 по привычке
    d = d.slice(0, 11);
    const p = d.slice(1);
    let out = '+7';
    if (p.length) out += ' ' + p.slice(0, 3);
    if (p.length > 3) out += ' ' + p.slice(3, 6);
    if (p.length > 6) out += '-' + p.slice(6, 8);
    if (p.length > 8) out += '-' + p.slice(8, 10);
    return out;
  };
  phone.addEventListener('focus', () => { if (!phone.value) phone.value = '+7 '; });
  phone.addEventListener('blur', () => { if (phone.value.trim() === '+7') phone.value = ''; });
  phone.addEventListener('input', () => {
    phone.value = phone.value.replace(/\D/g, '').length ? fmt(phone.value) : '';
    phone.removeAttribute('aria-invalid');
  });
  name.addEventListener('input', () => name.removeAttribute('aria-invalid'));

  const showErr = (msg, el) => {
    err.textContent = msg;
    err.hidden = false;
    if (el) { el.setAttribute('aria-invalid', 'true'); el.focus(); }
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    err.hidden = true;
    const data = {
      name: name.value.trim(),
      phone: phone.value.trim(),
      platforms: [...form.querySelectorAll('input[name=platform]:checked')].map((i) => i.value),
      page: document.URL,
      sentAt: new Date().toLocaleString('ru-RU'),
    };
    if (data.name.length < 2) return showErr('Напишите, как к вам обращаться.', name);
    if (data.phone.replace(/\D/g, '').length !== 11) return showErr('Проверьте номер: нужно 10 цифр после +7.', phone);

    submit.disabled = true;
    submit.textContent = 'Отправляем…';
    try {
      if (TG_TOKEN && TG_CHAT) {
        const text = '🔥 Новая заявка с сайта\n\nИмя: ' + data.name + '\nТелефон: ' + data.phone +
          '\nПлощадки: ' + (data.platforms.join(', ') || 'не выбраны') + '\nСтраница: ' + data.page + '\nВремя: ' + data.sentAt;
        const r = await fetch('https://api.telegram.org/bot' + TG_TOKEN + '/sendMessage', {
          method: 'POST',
          body: new URLSearchParams({ chat_id: TG_CHAT, text }),
        });
        if (!r.ok) throw new Error(r.status);
      }
      doneText.textContent = data.name + ', перезвоним на ' + data.phone + ' в течение 15 минут в рабочее время.';
      form.hidden = true;
      done.hidden = false;
    } catch (x) {
      showErr('Не получилось отправить. Позвоните нам или напишите в WhatsApp.');
    } finally {
      submit.disabled = false;
      submit.textContent = 'Оставить заявку';
    }
  });

  again.addEventListener('click', () => {
    form.reset();
    done.hidden = true;
    form.hidden = false;
    name.focus();
  });

  // Кнопка «Оставить заявку» в нижней панели: прокрутить и поставить курсор в поле имени
  document.querySelector('.d-lead')?.addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('lead').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    setTimeout(() => (form.hidden ? again : name).focus({ preventScroll: true }), 450);
  });
}
