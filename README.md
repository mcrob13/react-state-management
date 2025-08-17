README
Описание проекта

Это проект "Глобальный Чат", реализованный на React + TypeScript с использованием Redux Toolkit, redux-persist и react-router-dom.

Функционал:

Регистрация нового пользователя

Авторизация и хранение токена

Защита маршрутов (только авторизованный пользователь может зайти в чат)

Глобальный чат с сообщениями

Автоматическая подгрузка и отправка сообщений

Сохранение пользователя в localStorage через redux-persist

Виртуализация сообщений (react-window) для оптимизации рендеринга

Технологии

Redux Toolkit (createSlice, createAsyncThunk)
redux-persist — сохранение состояния между сессиями
react-router-dom v6 — маршрутизация
Axios — работа с API
react-window / VariableSizeList — виртуализация сообщений

Структура проекта

src/
│── App.tsx # Главный роутер приложения
│── index.tsx # Точка входа
│── store.ts # Redux Store + Persist
│── App.css / index.css # Стили
│
├── components/ # Переиспользуемые компоненты
│ ├── MainPage.tsx # Главная страница с выбором входа/регистрации
│ ├── ProtectedRoute.tsx # Обертка для защищённых роутов
│
├── pages/ # Страницы
│ ├── LoginPage.tsx # Страница входа
│ ├── RegisterPage.tsx # Страница регистрации
│ ├── ChatPage.tsx # Основной чат
│
├── features/
│ ├── user/
│ │ └── userSlice.ts # Авторизация, регистрация, токены
│ ├── chat/
│ │ └── chatSlice.ts # Сообщения чата
│
└── utils/
└── createAppSlice.ts # Обертка для создания slice

Запуск проекта
Установить зависимости
npm install

Запустить проект
npm run dev

Приложение будет доступно по адресу:
http://localhost:5173 (Vite)

Серверная часть

Фронтенд работает с API по адресу:

http://localhost:3001

Необходимо запустить backend

POST /register — регистрация

POST /login — авторизация (возвращает JWT токен)

GET /chats — получение сообщений

POST /chats — отправка сообщения

Маршруты

/ — главная страница (кнопки входа/регистрации)

/register — регистрация

/login — вход

/chat — глобальный чат (только для авторизованных пользователей)

Скриншоты интерфейса

![alt text](image.png)
![alt text](image-1.png)

Все API запросы обёрнуты в createAsyncThunk

В случае ошибок они логгируются в console.error
