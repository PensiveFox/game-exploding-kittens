# MindAR Target Files

Эта папка содержит файлы для AR трекинга с использованием MindAR.

## 🎯 Создание Target файла

### Способ 1: Использование MindAR Compiler (Рекомендуется)

1. **Откройте генератор target изображения**:
   ```
   http://localhost:3000/mind/target-generator.html
   ```

2. **Создайте target изображение**:
   - Сделайте скриншот цветного квадрата "TEA AR"
   - Сохраните как `tea-target.jpg`

3. **Сгенерируйте target файл**:
   - Перейдите на [MindAR Compiler](https://hiukim.github.io/mind-ar-js-doc/tools/compile)
   - Загрузите ваше изображение `tea-target.jpg`
   - Нажмите "Start"
   - Дождитесь завершения компиляции
   - Скачайте сгенерированный `targets.mind`

4. **Установите target файл**:
   ```bash
   # Поместите скачанный файл в:
   /frontend/public/mind/targets.mind
   ```

### Способ 2: Использование готового target файла

Если у вас есть готовый `targets.mind` файл, просто поместите его в эту папку.

## 📱 Использование AR

1. **Запустите приложение**:
   ```bash
   npm run dev
   ```

2. **Откройте AR страницу**:
   ```
   http://localhost:3000/tea
   ```

3. **Разрешите доступ к камере** когда браузер запросит

4. **Наведите камеру на target изображение**:
   - Используйте распечатанное изображение или экран другого устройства
   - Держите изображение ровно и хорошо освещенным
   - 3D чайник появится поверх изображения

## 🔧 Технические детали

### Требования к target изображению:
- **Размер**: минимум 300x300 пикселей
- **Контраст**: высокий контраст, четкие детали
- **Уникальность**: избегайте повторяющихся паттернов
- **Освещение**: хорошо освещенное, без бликов

### Поддерживаемые форматы:
- **Target файл**: `.mind` (бинарный формат MindAR)
- **Изображения**: `.jpg`, `.png`, `.webp`

### Оптимизация производительности:
- Используйте изображения с высоким контрастом
- Избегайте размытых или темных изображений
- Держите target изображение ровно относительно камеры

## 🐛 Устранение неполадок

### AR не запускается:
1. Проверьте, что файл `targets.mind` существует
2. Убедитесь, что браузер имеет доступ к камере
3. Попробуйте обновить страницу

### 3D модель не появляется:
1. Убедитесь, что target изображение хорошо освещено
2. Держите изображение ровно и стабильно
3. Попробуйте приблизить/отдалить камеру

### Низкая производительность:
1. Закройте другие вкладки браузера
2. Используйте более мощное устройство
3. Уменьшите разрешение камеры в настройках браузера

## 📚 Дополнительные ресурсы

- [MindAR Documentation](https://hiukim.github.io/mind-ar-js-doc/)
- [MindAR GitHub](https://github.com/hiukim/mind-ar-js)
- [Three.js Documentation](https://threejs.org/docs/)

## 🎨 Кастомизация

Для создания собственных target изображений:
1. Используйте изображения с богатыми деталями
2. Избегайте симметричных паттернов
3. Тестируйте в разных условиях освещения
4. Создавайте несколько вариантов для лучшего трекинга

## File Structure

```
/mind/
├── targets.mind          # Compiled target file (required)
├── target-image.jpg      # Original target image (optional, for reference)
└── README.md            # This file
```

## Testing

After adding your `targets.mind` file:
1. Start the development server
2. Navigate to `/tea`
3. Allow camera permissions
4. Point camera at your target image
5. The 3D teapot should appear on the target

## Troubleshooting

- **AR not starting**: Check browser console for errors
- **Target not detected**: Ensure good lighting and stable camera
- **Model not appearing**: Check that the target image is clearly visible
- **Performance issues**: Try using a smaller target image or different browser
