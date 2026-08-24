# Apps Financeiros IA

Três versões do mesmo app de controle financeiro pessoal (React Native + Expo), cada uma gerada por uma ferramenta de IA diferente, para comparação.

| Projeto | Gerado com | Expo SDK | React Native | Linguagem |
|---------|-----------|----------|--------------|-----------|
| [`agy/`](agy/) | Antigravity | 54 | 0.81.5 | JavaScript |
| [`claude/`](claude/) | Claude Code | 54 | 0.81.5 | JavaScript |
| [`codex/`](codex/) | Codex | **57** | 0.86.2 | TypeScript |

> **Nota sobre o `codex/`:** este projeto permanece intencionalmente no **Expo SDK 57** (os demais usam o SDK 54). A diferença de versão foi mantida de propósito — explicação a ser adicionada.

## O que os apps fazem

App mobile de controle financeiro pessoal com dados simulados em memória (sem backend):

- Login e criação de conta simulados
- Dashboard com saldo, entradas, saídas e movimentações recentes
- Cadastro, edição e exclusão de movimentações, com filtros e categorias
- Relatórios com comparativos visuais
- Navegação inferior (bottom tabs)

## Executar

Cada projeto é independente. Entre na pasta desejada e rode:

```bash
cd claude   # ou agy, ou codex
npm install
npx expo start
```

Depois, leia o QR code com o app **Expo Go** (Android/iOS) ou use as opções do terminal para abrir um emulador.

> Para o `codex/` (SDK 57) é necessário Node.js 22.13 ou superior.
