<div align="center">

# Absoloo

**Открытая IDE для Windows, где ИИ может изучать проект, менять код, запускать настоящий терминал, искать в интернете и работать с MCP-приложениями.**

[![Последний релиз](https://img.shields.io/github/v/release/mikkya2123-ship-it/Absoloo?style=flat-square&color=6ee7b7)](https://github.com/mikkya2123-ship-it/Absoloo/releases/latest)
[![Скачивания](https://img.shields.io/github/downloads/mikkya2123-ship-it/Absoloo/total?style=flat-square&color=60a5fa)](https://github.com/mikkya2123-ship-it/Absoloo/releases)
[![Лицензия: MIT](https://img.shields.io/badge/license-MIT-8b5cf6?style=flat-square)](LICENSE)

**[Скачать для Windows](https://github.com/mikkya2123-ship-it/Absoloo/releases/latest)** · [English](README.md) · [Все возможности](docs/FEATURES.md) · [Планы](ROADMAP.md)

</div>

## Absoloo в работе

https://github.com/user-attachments/assets/b515e499-e1a3-4441-95b9-161e278149ca

Постановочное демо в интерфейсе Absoloo. [Открыть MP4](docs/absoloo-demo.mp4).

## Одно рабочее пространство вместо ещё одной вкладки с чатом

Absoloo объединяет редактор Monaco, дерево проекта, терминал и агента, который умеет ими пользоваться. Подключайте своего провайдера и модель, подтверждайте рискованные действия и управляйте внешними приложениями через MCP.

| Возможность | Что это даёт |
| :--- | :--- |
| **Режимы Чат, Агент и План** | Обсудить вопрос, поручить изменения или сначала проверить план. |
| **Свои модели и ключи** | Выбрать модель из каталога или добавить OpenAI-совместимый endpoint. |
| **Настоящие инструменты проекта** | Читать и менять файлы, искать код, запускать команды и проверять Git diff. |
| **MCP-приложения** | Работать с Blender и поддерживаемыми приложениями ArtCraft из диалога. |
| **Контроль действий** | Подтверждения, пауза, остановка, очередь задач, уровни риска и лимиты. |
| **Визуальные ответы** | Показывать изображения и интерактивные SVG-схемы прямо в чате. |

## Быстрый старт

1. Скачайте установщик для Windows из [последнего релиза](https://github.com/mikkya2123-ship-it/Absoloo/releases/latest).
2. Установите Absoloo на Windows 10 или 11 (x64).
3. Откройте **Настройки → Подключения**, выберите провайдера и укажите API-ключ.
4. Откройте папку проекта и поставьте агенту конкретную задачу.

> [!NOTE]
> Приложение пока не подписано цифровым сертификатом, поэтому Windows SmartScreen может показать предупреждение. Скачивайте установщик только со страницы Releases этого репозитория. Стоимость API зависит от выбранного провайдера.

## Модели и приватность

- Каталог на основе [models.dev](https://models.dev) содержит тысячи моделей более чем 200 провайдеров.
- Поддерживаются OpenAI, Anthropic, Google, OpenRouter, DeepSeek, xAI, Groq, Mistral и свои OpenAI-совместимые API.
- API-ключи шифруются локально и не попадают в экспорт профилей подключения.
- Запросы и выбранный контекст проекта отправляются напрямую настроенному вами провайдеру; собственного прокси у Absoloo нет.

## Разработка

Понадобятся Windows, Node.js 24 и npm.

```powershell
git clone https://github.com/mikkya2123-ship-it/Absoloo.git
cd Absoloo
npm ci
npm run dev
```

| Команда | Назначение |
| :--- | :--- |
| `npm run typecheck` | Проверка TypeScript в Electron и интерфейсе |
| `npm test` | Запуск набора Node-тестов |
| `npm run build` | Сборка приложения в `out/` |
| `npm run dist` | Сборка установщика Windows в `dist/` |

Подробнее: [возможности](docs/FEATURES.md), [планы](ROADMAP.md), [участие в разработке](CONTRIBUTING.md), [история изменений](CHANGELOG.md) и [политика безопасности](SECURITY.md).

Обсудить идею можно в [GitHub Discussions](https://github.com/mikkya2123-ship-it/Absoloo/discussions), а сообщить об ошибке — через [готовую форму](https://github.com/mikkya2123-ship-it/Absoloo/issues/new?template=bug_report.yml).

Absoloo распространяется по [лицензии MIT](LICENSE).
