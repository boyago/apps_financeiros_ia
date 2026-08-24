export const CATEGORIES = [
  { id: '1', name: 'Salário', icon: 'cash-outline', color: '#00D09C' },
  { id: '2', name: 'Alimentação', icon: 'restaurant-outline', color: '#FF6B6B' },
  { id: '3', name: 'Transporte', icon: 'car-outline', color: '#FFB946' },
  { id: '4', name: 'Moradia', icon: 'business-outline', color: '#5B5FEF' },
  { id: '5', name: 'Lazer', icon: 'game-controller-outline', color: '#FF8C42' },
  { id: '6', name: 'Saúde', icon: 'medkit-outline', color: '#FF4757' },
  { id: '7', name: 'Educação', icon: 'school-outline', color: '#3742FA' },
  { id: '8', name: 'Outros', icon: 'ellipsis-horizontal-outline', color: '#8E8E9A' },
];

export const MOCK_TRANSACTIONS = [
  { id: '1', type: 'entrada', description: 'Salário', value: 5500.00, category: 'Salário', date: '2026-08-01', observation: 'Salário mensal' },
  { id: '2', type: 'saida', description: 'Supermercado', value: 450.00, category: 'Alimentação', date: '2026-08-03', observation: 'Compras do mês' },
  { id: '3', type: 'saida', description: 'Aluguel', value: 1200.00, category: 'Moradia', date: '2026-08-05', observation: '' },
  { id: '4', type: 'saida', description: 'Uber', value: 35.50, category: 'Transporte', date: '2026-08-07', observation: 'Ida ao médico' },
  { id: '5', type: 'entrada', description: 'Freelance', value: 800.00, category: 'Outros', date: '2026-08-10', observation: 'Projeto web' },
  { id: '6', type: 'saida', description: 'Academia', value: 89.90, category: 'Saúde', date: '2026-08-12', observation: 'Mensalidade' },
  { id: '7', type: 'saida', description: 'Curso Online', value: 197.00, category: 'Educação', date: '2026-08-14', observation: 'React Native' },
  { id: '8', type: 'saida', description: 'Cinema', value: 45.00, category: 'Lazer', date: '2026-08-15', observation: '' },
  { id: '9', type: 'saida', description: 'Restaurante', value: 120.00, category: 'Alimentação', date: '2026-08-18', observation: 'Jantar de aniversário' },
  { id: '10', type: 'entrada', description: 'Dividendos', value: 150.00, category: 'Outros', date: '2026-08-20', observation: 'Ações' },
];

export const MOCK_USER = {
  name: 'Alexandre',
  email: 'alexandre@email.com',
};
