// src/storage/vendedorStorage.js
import storage from "../services/storageService";

const KEY = "vendedores";

export default {
  loadAll() {
    return storage.load(KEY);
  },
  saveAll(list) {
    storage.save(KEY, list);
  }
};