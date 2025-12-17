// src/storage/produtoStorage.js

import storageService from "../services/storageService";

const KEY = "produtos";

export default {

  add(produto) {
    const produtos = storageService.load(KEY);
    produtos.push(produto);
    storageService.save(KEY, produtos);
  },

  findAll() {
    return storageService.load(KEY);
  },

  update(produtoAtualizado) {
    const produtos = storageService.load(KEY);
    const novos = produtos.map((p) =>
      p.id === produtoAtualizado.id ? produtoAtualizado : p
    );
    storageService.save(KEY, novos);
  },

  remove(id) {
    const produtos = storageService.load(KEY);
    const filtrados = produtos.filter((p) => p.id !== id);
    storageService.save(KEY, filtrados);
  }

};