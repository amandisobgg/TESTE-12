// src/storage/vendaStorage.js
const CHAVE = "vendas";

export const getVendas = () => {
  const data = localStorage.getItem(CHAVE);
  return data ? JSON.parse(data) : [];
};

export const setVendas = (vendas) => {
  localStorage.setItem(CHAVE, JSON.stringify(vendas));
};