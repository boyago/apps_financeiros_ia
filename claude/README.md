# Financeiro

App mobile de controle financeiro pessoal feito com React Native + Expo.

## Executar

```bash
npm install
npx expo start
```

Depois, leia o QR code com o app **Expo Go** (Android/iOS), ou pressione `a` (emulador Android), `i` (simulador iOS) ou `w` (navegador).

Login: qualquer e-mail e senha (dados simulados, sem backend).

## Estrutura

```
src/
  components/   Card, SummaryCard, TransactionItem, Input, SelectChips, PrimaryButton, Illustrations...
  context/      AppContext (auth + movimentações em memória)
  data/         categorias e movimentações simuladas
  navigation/   Stack (Login) + Bottom Tabs
  screens/      Login, Dashboard, Transactions, TransactionForm, Reports, Profile
  theme/        cores, espaçamentos, sombras
  utils/        formatação de moeda/data
```
