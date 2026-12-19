# Dreame MC1808 Card

Custom Lovelace-карта для Home Assistant: управление роботом-пылесосом **Dreame MC1808**
(интеграция «Dreame MC1808 Local»).

## Возможности

- Автоматическое обнаружение пылесоса Dreame MC1808 и связанных сущностей
- 4 вкладки: Уборка / Уход / Настройки / Ручное управление
- Интерактивная SVG-карта помещения с автокалибрацией позиции робота
- Выбор комнат и рисование зон уборки
- Русская и английская локализация
- Визуальный редактор конфигурации в Lovelace (ha-form)

## Установка

1. Откройте **HACS → Frontend → ⋮ (три точки) → Custom repositories**
2. Добавьте URL этого репозитория, категория — **Frontend**
3. Найдите **Dreame MC1808 Card** и нажмите **Install**
4. Перезагрузите браузер / очистите кэш Lovelace

## Конфигурация

Карта умеет автоматически находить пылесос Dreame MC1808. Можно также явно указать
entity.

Минимальная конфигурация:

```yaml
type: custom:dreame-mc1808-card
```

Явно заданная сущность и основные настройки:

```yaml
type: custom:dreame-mc1808-card
entity: vacuum.dreame_mc1808
name: Dreame MC1808
language: ru
default_tab: clean
show_manual: true
map_height: 240
```

Поддерживаются параметры `entity`, `name`, `language`, `default_tab`,
`show_manual`, `map_height` и расширенные переопределения `entities`.

## Тип карты

`custom:dreame-mc1808-card`
