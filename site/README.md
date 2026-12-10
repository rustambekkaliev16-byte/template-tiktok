# Сайт агентства «Лид Деливери»

Статический сайт без сборки: `index.html` + `css/styles.css` + `js/main.js`.

## Настройка
- Телефон +7 777 773-07-17, WhatsApp и Telegram @Rus447 уже стоят в `index.html`.
- Цены: блок `<ul class="plats">`. Опыт: `<dl class="stats">` и `<ul class="people">`.
- Заявки в Telegram: в `js/main.js` заполнить `TG_TOKEN` (токен бота от @BotFather) и `TG_CHAT` (id чата). Пока пусто, форма только показывает «Заявка принята».

## Новые блоки
Добавляйте `<section class="band">…</section>` после главного экрана, место отмечено комментарием в `index.html`.

## Деплой
Vercel или Netlify: Root Directory = `site`, без команды сборки.
