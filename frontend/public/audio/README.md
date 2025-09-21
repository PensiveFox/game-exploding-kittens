# Audio Files Directory

This directory contains audio files for the AR tea experience fact narration.

## Required Audio Files

The following audio files are referenced by the tea facts:

- `green-tea-fact.mp3` - Narration for green tea antioxidants fact
- `tea-ceremony-fact.mp3` - Narration for Japanese tea ceremony fact
- `expensive-tea-fact.mp3` - Narration for most expensive tea fact
- `meditation-tea-fact.mp3` - Narration for tea and meditation fact
- `british-tea-fact.mp3` - Narration for British tea culture fact
- `black-tea-energy-fact.mp3` - Narration for black tea energy fact
- `oolong-tea-fact.mp3` - Narration for oolong tea fact
- `tea-routes-fact.mp3` - Narration for tea trade routes fact

## Creating Audio Files

### Option 1: Text-to-Speech Services
- **Google Text-to-Speech**: https://cloud.google.com/text-to-speech
- **Amazon Polly**: https://aws.amazon.com/polly/
- **Microsoft Speech Service**: https://azure.microsoft.com/services/cognitive-services/speech-services/
- **ElevenLabs**: https://elevenlabs.io/ (high-quality AI voices)

### Option 2: Free TTS Tools
- **Balabolka** (Windows): Free TTS software
- **eSpeak** (Cross-platform): Command-line TTS
- **Festival** (Linux/Mac): Speech synthesis system
- **Online TTS**: https://ttsmp3.com/, https://www.naturalreaders.com/

### Option 3: Record Your Own
- **Audacity** (free): Record and edit audio
- **GarageBand** (Mac): Built-in recording software
- **Voice Recorder** (mobile): Simple voice recording apps

## Audio Requirements

For optimal user experience:
- **Format**: MP3 (widely supported)
- **Quality**: 128kbps or higher
- **Duration**: 10-30 seconds per fact
- **Volume**: Normalized levels
- **Language**: Russian (matching the UI text)

## Sample Text for Recording

Here are the Russian texts for each audio file:

### green-tea-fact.mp3
"Зелёный чай содержит катехины - мощные антиоксиданты, которые помогают защитить клетки от повреждений и могут снизить риск сердечно-сосудистых заболеваний."

### tea-ceremony-fact.mp3
"Японская чайная церемония садо или тя-но-ю - это духовная практика, основанная на принципах гармонии, уважения, чистоты и спокойствия."

### expensive-tea-fact.mp3
"Да Хун Пао - самый дорогой чай в мире. Оригинальные кусты растут в горах Уи в Китае, и цена этого чая может достигать тысячу четыреста долларов за грамм."

### meditation-tea-fact.mp3
"В буддийских монастырях чай используется для медитативных практик. Процесс заваривания и питья чая помогает достичь состояния осознанности и внутреннего покоя."

### british-tea-fact.mp3
"Традиция послеполуденного чая была введена герцогиней Бедфорд в тысяча восемьсот сороковом году и стала неотъемлемой частью британской культуры."

### black-tea-energy-fact.mp3
"Чёрный чай содержит теин - чайный кофеин, который даёт более мягкий и продолжительный прилив энергии по сравнению с кофе, без резких скачков."

### oolong-tea-fact.mp3
"Улун занимает промежуточное положение между зелёным и чёрным чаем. Его уникальный процесс обработки создаёт сложный вкусовой профиль с цветочными и фруктовыми нотами."

### tea-routes-fact.mp3
"Великий чайный путь соединял Китай с Россией через Монголию. Караваны везли чай более одиннадцати тысяч километров, что занимало шестнадцать-восемнадцать месяцев."

## Fallback Behavior

If audio files are missing:
- The audio player will still appear in the UI
- Clicking play will show an error in console
- The text content remains fully accessible
- User experience continues normally

## File Structure

```
/audio/
├── green-tea-fact.mp3
├── tea-ceremony-fact.mp3
├── expensive-tea-fact.mp3
├── meditation-tea-fact.mp3
├── british-tea-fact.mp3
├── black-tea-energy-fact.mp3
├── oolong-tea-fact.mp3
├── tea-routes-fact.mp3
└── README.md
```

## Testing Audio

1. Add your MP3 files to this directory
2. Start the development server
3. Navigate to `/tea`
4. Click "Ещё факты" to load a random fact
5. Click the play button to test audio playback

## Optimization Tips

- **Compress audio**: Use tools like Audacity to reduce file size
- **Consistent volume**: Normalize all audio files to same level
- **Clear pronunciation**: Ensure text is clearly spoken
- **Background noise**: Remove any background noise or echo
