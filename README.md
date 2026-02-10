# 🎯 Target App

> ⚡ Aplicação mobile multiplataforma com React Native, Expo e TypeScript

[![React Native](https://img.shields.io/badge/React%20Native-0.81.5-61dafb?style=flat-square&logo=react)](https://reactnative.dev)
[![Expo](https://img.shields.io/badge/Expo-54.0.33-000000?style=flat-square&logo=expo)](https://expo.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-3178c6?style=flat-square&logo=typescript)](https://www.typescriptlang.org)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

---

## 🚀 Quick Start

```bash
# 📦 Instalar dependências
npm install

# 🏃 Iniciar desenvolvimento
npm start

# 📱 Rodar no Android
npm run android

# 🍎 Rodar no iOS
npm run ios
```

---

## 📚 Stack Técnico

| 🔨 Área | 📦 Tecnologia | 📌 Versão |
|---------|---|---|
| **UI Framework** | React + React Native | 19.1.0 / 0.81.5 |
| **Roteamento** | Expo Router | ~6.0.23 |
| **Tipagem** | TypeScript | ~5.9.2 |
| **Plataforma** | Expo | ~54.0.33 |
| **Navegação** | Expo Router | ~6.0.23 |



---

## 🔧 Dependências Auxiliares

| 📦 Pacote | 🎯 Função |
|-----------|----------|
| `expo-status-bar` | Controle da barra de status |
| `expo-constants` | Constantes do Expo |
| `expo-linking` | Deep links & URL handling |
| `react-native-safe-area-context` | Suporte a notches |
| `react-native-screens` | Performance otimizada |

---

## 💻 Pré-requisitos

### 🛠️ Obrigatório
- **Node.js** 16+ 
- **npm** ou **yarn**
- **Expo CLI**: `npm install -g expo-cli`

### 📱 Android
- JDK 11+, Android SDK 28+, Android Studio

### 🍎 iOS (macOS)
- Xcode 14+, CocoaPods

---

## 🎬 Comandos Principais

```bash
# 🏃 Dev server
npm start

# 📱 Android / 🍎 iOS / 🌐 Web
npm run android    # Emulator ou device
npm run ios        # Simulador ou device
npm run web        # Browser
```



---

## 📂 Estrutura do Projeto

```
target/
├── 📁 src/
│   ├── 📁 app/                    # 🗂️ Rotas & Telas
│   │   ├── _layout.tsx            # 🏗️ Layout raiz
│   │   ├── index.tsx              # 🏠 Home
│   │   ├── target.tsx             # 🎯 Tela target
│   │   ├── 📁 in-progress/[id].tsx # 🔄 Dinâmica
│   │   └── 📁 transaction/[id].tsx # 💳 Dinâmica
│   └── 📁 theme/
│       └── colors.ts              # 🎨 Paleta centralizada
├── 📁 android/                    # 🤖 Nativo Android
├── 📁 ios/                        # 🍎 Nativo iOS
├── 📁 assets/                     # 🖼️ Imagens & ícones
├── app.json                       # ⚙️ Config Expo
├── tsconfig.json                  # 🔤 TypeScript
└── package.json                   # 📦 Dependências
```

---

## ⚡ Configuração TypeScript

```json
{
  "compilerOptions": {
    "paths": { "@/*": ["./src/*"] }
  },
  "extends": "expo/tsconfig.base"
}
```

✨ **Path Alias:** Usar `@/theme/colors` ao invés de paths relativos

---

## 💡 Guia Rápido de Desenvolvimento

### ✨ Adicionar Nova Tela

```typescript
// src/app/profile.tsx
import { View, Text } from 'react-native';
import { colors } from '@/theme/colors';

export default function Profile() {
  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <Text>Perfil</Text>
    </View>
  );
}
```

Disponível automaticamente em `/profile` ✅

### 🔗 Rotas Dinâmicas

```typescript
// src/app/user/[id].tsx
import { useLocalSearchParams } from 'expo-router';

export default function UserDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <Text>Usuário: {id}</Text>;
}
```

Acessível: `/user/123` 🎯

### 🎨 Usar Cores

```typescript
import { colors } from '@/theme/colors';

const styles = {
  bg: { backgroundColor: colors.white },
};
```

### 🧭 Navegação

```typescript
import { useRouter } from 'expo-router';

const router = useRouter();
router.push('/transaction/123');
```

---

## 🏗️ Build & Deploy



```bash
# 🔨 Android (APK)
npm install -g eas-cli
eas build --platform android --local

# 🍎 iOS
eas build --platform ios --local
```

---

## 🐛 Troubleshooting

| 🚨 Problema | ✅ Solução |
|------------|-----------|
| `android/local.properties` não encontrado | `echo sdk.dir=%ANDROID_HOME% > android/local.properties` |
| Metro bundler crash | `expo start --clear` |
| Dependência conflitante | `npm install expo@54.0.33 expo-router@6.0.23` |
| iOS falha | `cd ios && pod install && cd ..` |
| Deep link não funciona | Verificar `scheme` em `app.json` |

---

## 🔗 Links Úteis

📖 **Documentação**
- [React Native](https://reactnative.dev) 
- [Expo Docs](https://docs.expo.dev)
- [Expo Router](https://docs.expo.dev/routing/introduction/)
- [TypeScript](https://www.typescriptlang.org)

🎮 **Comunidade**
- [Expo Forums](https://forums.expo.dev)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/react-native)

🛠️ **Ferramentas**
- 🔬 Expo DevTools
- 🐛 React Native Debugger  
- 🤖 Android Studio
- 🍎 Xcode

---

## 📝 Identifiers

| 📱 Plataforma | 🆔 Package Name |
|---------------|-----------------|
| Android | `com.danielc.target` |
| iOS | `com.danielc.target` |

**Versão:** 1.0.0  
**Status:** 🚀 Production Ready

---

## 💡 Boas Práticas

✅ Sempre usar `@/` ao importar  
✅ Tipar com TypeScript (evitar `any`)  
✅ Centralizar cores em `colors.ts`  
✅ Dividir em componentes pequenos  
✅ Usar Safe Area em layouts  

---

## 📞 Support

❓ Dúvidas? Abra uma issue no repositório  
🐛 Encontrou bug? Reporte com detalhes  
💬 Sugestões? PR é bem-vindo!  

---

<div align="center">

**Desenvolvido com ❤️ usando Expo & React Native**

⭐ Se útil, deixe uma estrela! ⭐

</div>
