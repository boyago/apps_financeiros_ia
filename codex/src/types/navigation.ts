export type AuthStackParamList = {
  Login: undefined;
  CriarConta: undefined;
};

export type MainTabParamList = {
  Inicio: undefined;
  Movimentacoes: undefined;
  Adicionar: undefined;
  Relatorios: undefined;
  Perfil: undefined;
};

export type AppStackParamList = {
  Principal: undefined;
  EditarMovimentacao: { transactionId: string };
};
