# 🔧 Исправление заголовков API

## Что было исправлено:

### Изменения в заголовках:
- ❌ Было: `Authorization: Bearer ${FUSIONBRAIN_API_KEY}`
- ✅ Стало: `X-Mals-Id: ${FUSIONBRAIN_API_KEY}`

### Добавлен режим CORS:
```javascript
mode: 'cors'
```

## 📋 Правильный формат запроса:

```javascript
const response = await fetch('https://fusionbrain.ai/api/v1/text2image/run', {
    method: 'POST',
    mode: 'cors',
    headers: {
        'Content-Type': 'application/json',
        'X-Mals-Id': 'YOUR_API_KEY'
    },
    body: JSON.stringify({
        type: 'GENERATE',
        numImages: 1,
        width: 1024,
        height: 1024,
        generateParams: {
            query: 'описание изображения'
        }
    })
});
```

## 🎯 Важные моменты:

1. **Заголовок API** - FusionBrain использует `X-Mals-Id` вместо `Authorization`
2. **CORS mode** - Указываем явно для обхода проблем с CORS
3. **Content-Type** - Обязательно `application/json`

## ✅ Теперь все должно работать!

Используйте обновленный код для генерации изображений.
