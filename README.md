# Nuxt Movie App

Небольшое Nuxt 4 приложение для поиска фильмов через OMDb. Запросы к внешним API проходят через
Nuxt server routes, поэтому OMDb API key не попадает в клиентский bundle. Авторизация использует
demo API EscuelaJS и серверные `HttpOnly` cookies.

## Настройка

```bash
npm install
cp .env.example .env
```

Укажите `NUXT_OMDB_API_KEY` в `.env`. Остальные URL уже имеют demo-значения по умолчанию.

## Запуск

```bash
npm run dev
```

## Запуск в Docker

Соберите production-образ:

```bash
docker build -t nuxt-movie-app .
```

Запустите контейнер, передав OMDb API key только во время запуска:

```bash
docker run --rm \
  -p 3000:3000 \
  -e NUXT_OMDB_API_KEY=your_api_key \
  --name nuxt-movie-app \
  nuxt-movie-app
```

После запуска приложение доступно по адресу `http://localhost:3000`.

Demo credentials EscuelaJS:

```text
email: john@mail.com
password: changeme
```

Учётные данные приведены только для внешнего demo API и не записаны в форму входа приложения.

## Проверки качества

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Переменные окружения

- `NUXT_OMDB_API_KEY` — обязательный OMDb API key.
- `NUXT_OMDB_BASE_URL` — адрес OMDb, по умолчанию `https://www.omdbapi.com`.
- `NUXT_AUTH_BASE_URL` — адрес auth API, по умолчанию EscuelaJS.
