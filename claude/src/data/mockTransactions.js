const daysAgo = (n) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  d.setHours(12, 0, 0, 0);
  return d.toISOString();
};

export const MOCK_TRANSACTIONS = [
  { id: '1', type: 'income', description: 'Salário mensal', amount: 5200, category: 'salario', date: daysAgo(1), note: 'Empresa XYZ' },
  { id: '2', type: 'expense', description: 'Supermercado', amount: 486.9, category: 'alimentacao', date: daysAgo(2), note: '' },
  { id: '3', type: 'expense', description: 'Aluguel', amount: 1500, category: 'moradia', date: daysAgo(3), note: 'Referente ao mês atual' },
  { id: '4', type: 'expense', description: 'Uber para o trabalho', amount: 34.5, category: 'transporte', date: daysAgo(4), note: '' },
  { id: '5', type: 'expense', description: 'Cinema', amount: 72, category: 'lazer', date: daysAgo(5), note: 'Com a família' },
  { id: '6', type: 'income', description: 'Freelance site', amount: 1200, category: 'outros', date: daysAgo(7), note: 'Projeto landing page' },
  { id: '7', type: 'expense', description: 'Farmácia', amount: 89.9, category: 'saude', date: daysAgo(8), note: '' },
  { id: '8', type: 'expense', description: 'Curso online', amount: 149.9, category: 'educacao', date: daysAgo(10), note: 'Assinatura anual' },
  { id: '9', type: 'expense', description: 'Restaurante', amount: 120, category: 'alimentacao', date: daysAgo(12), note: '' },
  { id: '10', type: 'expense', description: 'Conta de luz', amount: 210.35, category: 'moradia', date: daysAgo(15), note: '' },
];
