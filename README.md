# Спринт 9. Демо для вебінару

Код з двох конспектів: спершу Node.js у терміналі, потім Fetch, потім React на `http://localhost:5173`. API каталогу – `http://localhost:3000`. Проксі Vite пересилає `/api` на порт 3000, тому на сервері немає заголовків CORS.

`StrictMode` увімкнено навмисно: у Network список завантажується двічі, перший запит скасований.

Порт 3000 один. Скрипти з `ajax-demos` (крім `axios-demo.js`), `hello-server.js` і `api.js` самі його займають. Перед ними зупиніть каталог, і навпаки.

## Перед ефіром

```powershell
npm install
npm run reset
```

`npm run reset` повертає три товари в `server/products.json`.

## 1. Node.js

Команди з теки `node-demos`, щоб відносні файли лягли поруч зі скриптом.

```powershell
cd node-demos
node blocking.js
node non-blocking.js
node order.js
node order-timers.js
node order-timers.cjs
node app.js
node app.cjs
node env.js
node --env-file=.env env.js
node files.js
node read-config.js
```

`order-timers.js` (ESM) друкує `sync`, `promise`, `nextTick`, `timeout`. Той самий код у `order-timers.cjs` друкує `nextTick` перед `promise`.

Далі два сервери, кожен тримає порт 3000. Зупиніть попередній через Ctrl+C.

```powershell
node hello-server.js
```

В іншому терміналі: `curl.exe -i http://localhost:3000/hello`

```powershell
node api.js
```

`curl.exe "http://localhost:3000/api/todos?done=false"` і `curl.exe -i http://localhost:3000/api/users`.

## 2. Fetch

Каталог має бути зупинений. Команди з кореня проєкту: кожен файл сам піднімає сервер на 3000 і закриває його.

```powershell
node ajax-demos/json.js
node ajax-demos/query.js
node ajax-demos/get.js
node ajax-demos/errors.js
node ajax-demos/request-json.js
node ajax-demos/post.js
node ajax-demos/abort.js
node ajax-demos/parallel.js
```

`axios-demo.js` ходить у каталог, тому спершу запустіть його в окремому терміналі (`npm run server`), і після скрипта поверніть товари: `npm run reset`.

```powershell
node ajax-demos/axios-demo.js
```

## 3. React

```powershell
npm run server:race
npm run dev
```

`server:race` – той самий `server/server.js`, але GET відповідає із затримкою: коротший пошук повільніший за довший. Так на екрані встигає з'явитися «Searching…», і стара відповідь не затирає нову. `npm run server` – без затримки, як у конспекті.

| Блок | Екран | Файл |
| --- | --- | --- |
| Список, стани loading / error | `http://localhost:5173/#list` | `src/ProductList.jsx` |
| Пошук і скасування | `#search` | `src/ProductSearch.jsx` |

У пошуку початковий `loading` стоїть `true`: інакше до першої відповіді на мить з'являється «Nothing found». У конспекті там `false`.
| Форма, POST | `#form` | `src/AddProduct.jsx`, батько `src/Catalog.jsx` |
| Запит повз проксі | `#cors` | `src/CorsProbe.jsx` |

Щоб показати помилку списку або пошуку, зупиніть сервер і оновіть сторінку. Проксі віддасть 502.

Невалідний товар без браузера:

```powershell
curl.exe -X POST http://localhost:3000/api/products -H "Content-Type: application/json" -d '{"title":"Desk"}'
```
