# Dreame MC1808 Card

Custom Lovelace-карта для Home Assistant: управление роботом-пылесосом **Dreame MC1808** (интеграция «Dreame MC1808 Local»).

## Возможности

- Автоматическое обнаружение сущностей по `device_id`
- 4 вкладки: Уборка / Уход / Настройки / Ручное управление
- Интерактивная SVG-карта помещения с автокалибрацией позиции робота
- Выбор комнат и рисование зон уборки
- Русская и английская локализация
- Визуальный редактор конфигурации прямо в LovelACE (ha-form)

## Установка

1. Откройте **HACS → Frontend → ⋮ (три точки) → Custom repositories**
2. Добавьте URL этого репозитория, категория — **Frontend**
3. Найдите **Dreame MC1808 Card** и нажмите **Install**
4. Перезагрузите браузер / очистите кэш Lovelace

## Конфигурация

Минимальная конфигурация (сущности обнаруживаются автоматически):

```yaml
type: custom:dreame-mc1808-card
device_id: <ID устройства из интеграции Dreame MC1808 Local>
```

Полная конфигурация:

```yaml
type: custom:dreame-mc1808-card
device_id: xxxxxxxx
title: Робот-пылесос
language: ru # ru | en (по умолчанию язык HA)
show_map: true
```

## Тип карты

`custom:dreame-mc1808-card`
