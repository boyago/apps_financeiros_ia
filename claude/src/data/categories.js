export const CATEGORIES = [
  { id: 'salario', name: 'Salário', icon: 'cash-outline', color: '#16A34A' },
  { id: 'alimentacao', name: 'Alimentação', icon: 'restaurant-outline', color: '#F59E0B' },
  { id: 'transporte', name: 'Transporte', icon: 'car-outline', color: '#3B82F6' },
  { id: 'moradia', name: 'Moradia', icon: 'home-outline', color: '#8B5CF6' },
  { id: 'lazer', name: 'Lazer', icon: 'game-controller-outline', color: '#EC4899' },
  { id: 'saude', name: 'Saúde', icon: 'medkit-outline', color: '#EF4444' },
  { id: 'educacao', name: 'Educação', icon: 'school-outline', color: '#0EA5E9' },
  { id: 'outros', name: 'Outros', icon: 'ellipsis-horizontal-circle-outline', color: '#6B7280' },
];

export const getCategory = (id) =>
  CATEGORIES.find((c) => c.id === id) || CATEGORIES[CATEGORIES.length - 1];
