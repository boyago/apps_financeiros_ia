export const formatCurrency = (value) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

export const formatDate = (dateStr) => {
  const parts = dateStr.split('-');
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
};

export const formatDateShort = (dateStr) => {
  const parts = dateStr.split('-');
  return `${parts[2]}/${parts[1]}`;
};
