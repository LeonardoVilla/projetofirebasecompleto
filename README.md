# 📱 AppFire - Guia Completo de Desenvolvimento Mobile com Expo

Bem-vindo! Este é um projeto de demonstração para aprender **desenvolvimento mobile cross-platform** (Android, iOS e Web) usando **React Native**, **Expo** e **TypeScript**.

---

## 🎯 O que é este projeto?

**AppFire** é um aplicativo mobile que gerencia alunos e autenticação de usuários. Foi desenvolvido como exemplo educacional para mostrar os conceitos fundamentais de desenvolvimento mobile moderno.

### 🌟 Características principais:
- ✅ Suporta iOS, Android e Web (um único código)
- ✅ Autenticação com Firebase
- ✅ Interface com navegação por abas
- ✅ TypeScript para mais segurança de tipos
- ✅ Tema automático (claro/escuro)
- ✅ Roteamento baseado em arquivos (como Next.js)

---

## 🛠️ Tecnologias Utilizadas

### Core
| Tecnologia | Versão | O que é? |
|-----------|--------|---------|
| **React Native** | 0.81.5 | Framework para criar apps mobile com JavaScript |
| **Expo** | ~54.0.33 | Plataforma que facilita o desenvolvimento com React Native |
| **TypeScript** | ~5.9.2 | JavaScript com tipagem estática (mais seguro) |
| **React** | 19.1.0 | Biblioteca para construir interfaces |

### Navegação & Roteamento
| Biblioteca | O que faz? |
|-----------|-----------|
| **Expo Router** | Roteamento baseado em arquivos (sistema de pastas = rotas) |
| **React Navigation** | Navegação entre telas |
| **React Native Screens** | Otimiza performance da navegação |

### Backend & Dados
| Biblioteca | O que faz? |
|-----------|-----------|
| **Firebase** | Autenticação, banco de dados e armazenamento em nuvem |

### UI & Experiência
| Biblioteca | O que faz? |
|-----------|-----------|
| **Expo Vector Icons** | Ícones profissionais |
| **Expo Font** | Carregar fontes customizadas |
| **Expo Haptics** | Feedback háptico (vibração) |
| **Expo Image** | Carregamento otimizado de imagens |
| **Expo Splash Screen** | Tela de carregamento |
| **React Native Toast Message** | Notificações tipo toast |
| **React Native Gesture Handler** | Gestos personalizados |
| **React Native Reanimated** | Animações suaves |

### Desenvolvimento
| Ferramenta | O que faz? |
|-----------|-----------|
| **ESLint** | Verifica qualidade do código |
| **React Compiler** | Otimiza automáticamente componentes React |

---

## 📋 Pré-requisitos

Antes de começar, você precisa ter instalado:

### 1. **Node.js e NPM**
   - Baixe em: https://nodejs.org/ (recomendado versão LTS)
   - Verifique a instalação:
   ```bash
   node --version
   npm --version
   ```

### 2. **Git** (opcional, mas recomendado)
   - Baixe em: https://git-scm.com/

### 3. **Editor de Código**
   - Recomendado: [Visual Studio Code](https://code.visualstudio.com/)

### 4. **Emuladores (opcional)**
   - **Android**: [Android Studio](https://developer.android.com/studio)
   - **iOS**: Xcode (apenas em Mac)

---

## 🚀 Como Executar o Projeto

### Passo 1: Clonar/Abrir o Projeto
```bash
# Se estiver clonando
git clone <url-do-repositorio>
cd appfire

# Se já está no diretório
cd c:\repos\appfire
```

### Passo 2: Instalar Dependências
```bash
npm install
```
✅ **O que faz**: Baixa todas as bibliotecas listadas no `package.json`

### Passo 3: Iniciar o Servidor de Desenvolvimento
```bash
npm start
```
ou
```bash
npx expo start
```

### Passo 4: Escolher Onde Executar

Você verá opções no terminal:

```
› Press s │ Android
› Press i │ iOS (se em Mac)
› Press w │ Web
› Press r │ Reload app
› Press m │ Menu
```

**Opções:**
- **`s` - Android**: Abre em emulador Android (precisa do Android Studio)
- **`i` - iOS**: Abre em simulador iOS (apenas Mac com Xcode)
- **`w` - Web**: Abre em navegador (http://localhost:8081)
- **`a` - Expo Go**: Escaneia QR code no app Expo Go (celular físico)

---

## 📁 Estrutura do Projeto

```
appfire/
├── app/                          # 📄 Código da aplicação
│   ├── _layout.tsx              # Layout raiz
│   ├── modal.tsx                # Componente de modal
│   ├── (auth)/                  # 🔐 Rotas de autenticação
│   │   └── index.tsx            # Tela de login
│   └── (tabs)/                  # 📱 Rotas com abas
│       ├── _layout.tsx          # Layout com navegação de abas
│       ├── index.tsx            # Tela inicial
│       ├── cadAlunos.tsx        # Cadastro de alunos
│       ├── conAluno.tsx         # Consulta de alunos
│       └── altAluno.tsx         # Alteração de alunos
│
├── components/                   # 🧩 Componentes reutilizáveis
│   ├── frm-login.tsx            # Formulário de login
│   ├── frm-aluno.tsx            # Formulário de aluno
│   ├── lst-aluno.tsx            # Lista de alunos
│   ├── ui/                      # Componentes de UI base
│   └── ...
│
├── constants/                    # ⚙️ Constantes
│   └── theme.ts                 # Cores e estilos do tema
│
├── hooks/                        # 🎣 React Hooks customizados
│   ├── use-color-scheme.ts      # Detecta tema claro/escuro
│   └── use-theme-color.ts       # Gerencia cores do tema
│
├── lib/                          # 📚 Utilitários
│   └── firebase.ts              # Configuração do Firebase
│
├── assets/                       # 🖼️ Imagens, ícones, fonts
│   └── images/
│
├── package.json                  # 📦 Dependências do projeto
├── app.json                      # ⚙️ Configuração do Expo
├── tsconfig.json                 # ⚙️ Configuração do TypeScript
└── README.md                     # 📖 Este arquivo
```

### 🔍 Entendendo as pastas especiais:

- **`(auth)` e `(tabs)`**: Parênteses criam **grupos de rotas** que não aparecem na URL. Isso organiza o código sem afetar a navegação.

---

## 🎓 Guia Passo a Passo: Criar seu próprio projeto

Se você quer criar um projeto novo do zero, siga estes passos:

### 1️⃣ Criar um novo projeto Expo

```bash
npx create-expo-app meu-app-mobile
cd meu-app-mobile
```

### 2️⃣ Instalar dependências principais

```bash
npm install expo-router react-native-screens react-native-safe-area-context
npm install @react-navigation/bottom-tabs @react-navigation/elements
npm install @expo/vector-icons expo-font expo-splash-screen
npm install typescript @types/react --save-dev
```

### 3️⃣ Criar estrutura de pastas

```bash
# Navegue para a pasta do projeto
cd meu-app-mobile

# Crie as pastas
mkdir -p app/(tabs) app/(auth)
mkdir -p components/ui
mkdir -p lib hooks constants assets/images
```

### 4️⃣ Configurar TypeScript

```bash
# Criar tsconfig.json
```

Conteúdo básico:
```json
{
  "compilerOptions": {
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "jsx": "react-jsx",
    "lib": ["ES2020"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "target": "ES2020"
  },
  "include": ["**/*.ts", "**/*.tsx"],
  "exclude": ["node_modules"]
}
```

### 5️⃣ Criar tela inicial

Crie `app/index.tsx`:
```tsx
import { View, Text } from 'react-native';

export default function Home() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Olá, mundo! 👋</Text>
    </View>
  );
}
```

### 6️⃣ Executar o projeto

```bash
npm start
```

Pressione `w` para Web ou `s` para Android!

---

## 📦 Instalando Firebase (para Backend)

Se quiser adicionar autenticação e banco de dados como neste projeto:

```bash
npm install firebase
```

**Motivo**: Firebase fornece autenticação pronta, banco de dados em tempo real e armazenamento.

Depois, crie `lib/firebase.ts`:
```tsx
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "SEU_API_KEY",
  authDomain: "seu-projeto.firebaseapp.com",
  projectId: "seu-projeto-id",
  storageBucket: "seu-projeto.appspot.com",
  messagingSenderId: "seu-sender-id",
  appId: "seu-app-id"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
```

---

## 💡 Comandos Úteis

```bash
# Iniciar desenvolvimento
npm start

# Teste no Android
npm run android

# Teste no iOS (apenas Mac)
npm run ios

# Teste na web
npm run web

# Verificar qualidade de código
npm run lint

# Resetar projeto
npm run reset-project
```

---

## 🐛 Troubleshooting Comum

### Erro: "Port 8081 is already in use"
```bash
# Limpar porta
lsof -i :8081
kill -9 <PID>

# Ou usar outra porta
npx expo start --port 8082
```

### Erro: "Could not find Android SDK"
- Instale [Android Studio](https://developer.android.com/studio)
- Configure as variáveis de ambiente ANDROID_HOME

### Emulador não abre
- Verifique se o emulador está ligado
- Tente: `adb kill-server` e `adb start-server`

---

## 📚 Recursos para Aprender

### Documentação Oficial
- [Expo Docs](https://docs.expo.dev/) - Documentação completa
- [React Native Docs](https://reactnative.dev/) - Guia do framework
- [Expo Router Guide](https://docs.expo.dev/router/introduction/) - Roteamento

### Tutoriais
- [Expo Tutorial Oficial](https://docs.expo.dev/tutorial/introduction/)
- [React Native Beginners](https://reactnative.dev/docs/getting-started)

### Comunidade
- [Discord Expo](https://chat.expo.dev/)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/react-native)

---

## 🎯 Próximos Passos para Aprender

1. **Componentes**: Estude como criar componentes reutilizáveis
2. **Hooks**: Aprenda State (useState) e efeitos (useEffect)
3. **Navegação**: Entenda como navegar entre telas
4. **Firebase**: Configure autenticação real
5. **Estilo**: Domine StyleSheet e Layouts com Flexbox
6. **Performance**: Otimize renders com useMemo e useCallback

---

## 📝 Notas Importantes

- Este projeto usa **Expo v54** (referência: https://docs.expo.dev/versions/v54.0.0/)
- React Native 0.81.5 com New Architecture habilitada
- TypeScript é obrigatório (muito mais seguro!)
- Sempre commite o `package-lock.json`

---

## 👥 Contribuindo

Para contribuir com melhorias:
1. Faça um fork do projeto
2. Crie uma branch (`git checkout -b feature/nome`)
3. Commit suas mudanças (`git commit -m 'Add: descrição'`)
4. Push para a branch (`git push origin feature/nome`)
5. Abra um Pull Request

---

## 📄 Licença

Este projeto é fornecido como material educacional.

---

**Bom desenvolvimento! 🚀 Qualquer dúvida, consulte a documentação oficial do Expo.**
