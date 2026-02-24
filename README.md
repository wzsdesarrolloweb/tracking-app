# Trackeo Actividades

App Android (Expo/React Native) para registrar 4 retos físicos diarios con reconocimiento de voz continuo.

## Stack
- **Expo SDK 54** + React Native 0.81
- **Zustand** - State management
- **AsyncStorage** - Persistencia local
- **expo-speech-recognition** - Escucha continua de voz
- **react-native-reanimated** - Animaciones fluidas
- **lottie-react-native** - Animación confetti
- **expo-haptics** - Feedback táctil

## Setup

```bash
npm install
npx expo start --android
```

## Estructura

```
src/
├── constants/
│   ├── types.ts          # TypeScript interfaces (Challenge, DailyChallenges)
│   └── challenges.ts     # Data de los 4 retos hardcodeados
├── store/
│   └── challengeStore.ts # Zustand store (estado global)
├── services/
│   └── voiceService.ts   # expo-speech-recognition wrapper
├── hooks/
│   └── useChallenges.ts  # Custom hook para consumir el store
├── components/
│   ├── ChallengeCard.tsx # Tarjeta individual de reto
│   ├── Header.tsx        # Header con fecha y contador
│   └── ConfettiAnimation.tsx # Overlay de confetti
└── screens/
    └── HomeScreen.tsx    # Pantalla principal (única)
```

## Retos del día (hardcodeados)
| Reto        | Meta | Step | Keywords de voz               |
|-------------|------|------|-------------------------------|
| Flexiones   | 50   | +10  | "flexiones", "flexión"        |
| Sentadillas | 50   | +10  | "sentadillas", "sentadilla"   |
| Abdominales | 50   | +10  | "abdominales", "abdominal"    |
| Caminar     | 50   | +10  | "caminar", "caminata"         |

## Lógica principal
- Botón +10 o comando de voz → `store.updateProgress(id, 10)`
- Si progress >= goal → marcar como completado
- Si 4/4 completados → mostrar confetti
- Al abrir app con nueva fecha → reset automático de todos los retos

## Notas para agentes
- Los tipos están en `src/constants/types.ts` — NO modificar sin avisar
- El store es la fuente de verdad — no manejar estado local en componentes
- Voice service debe retornar el `ChallengeId` correspondiente al keyword detectado
- Sin audio, solo feedback visual (animaciones) y táctil (haptics)
