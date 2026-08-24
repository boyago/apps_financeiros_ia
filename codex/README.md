# Meu Bolso

Aplicativo mobile de controle financeiro pessoal criado com React Native, Expo e TypeScript. O projeto usa dados simulados em memória para permitir testes imediatos, sem backend.

## Funcionalidades

- Login e criação de conta simulados
- Dashboard com saldo, entradas, saídas e movimentações recentes
- Cadastro, edição e exclusão de movimentações
- Filtros para entradas e saídas
- Oito categorias financeiras
- Relatório com comparativo visual e despesas por categoria
- Navegação inferior com cinco áreas
- Layout responsivo para celular e tablet

## Estrutura

```text
assets/images/           Ilustrações do aplicativo
src/components/          Componentes reutilizáveis
src/context/             Estado global das movimentações
src/data/                Dados simulados
src/navigation/          Stacks e navegação inferior
src/screens/auth/        Login e criação de conta
src/screens/main/        Dashboard, CRUD, relatórios e perfil
src/theme/               Cores, espaçamentos e estilos compartilhados
src/types/               Tipos de finanças e navegação
src/utils/               Formatação e metadados de categorias
```

## Executar

É necessário ter uma versão do Node.js compatível com o Expo SDK 57 (Node.js 22.13 ou superior).

```bash
npm install
npx expo start
```

Depois, escaneie o QR code com o Expo Go ou use as opções do terminal para abrir um emulador Android/iOS.

Na tela de login, os dados de demonstração já vêm preenchidos; basta tocar em **Entrar**.

## Verificações

```bash
npm run typecheck
npm run doctor
```

Os registros são mantidos somente durante a sessão. Ao reiniciar o aplicativo, os dados simulados originais são restaurados.
