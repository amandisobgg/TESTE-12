import storage from "../services/storageService";

const KEY = "produtos";

export default {
  findAll() {
    return storage.load(KEY);
  },

  findById(id) {
    const lista = storage.load(KEY);
    return lista.find(p => Number(p.id) === Number(id));
  },

  add(produto) {
    let lista = storage.load(KEY);
    produto.id = Date.now();
    lista.push(produto);
    storage.save(KEY, lista);
    return produto;
  },

  update(produtoAtualizado) {
    const lista = storage.load(KEY);
    const novos = lista.map(p => (Number(p.id) === Number(produtoAtualizado.id) ? produtoAtualizado : p));
    storage.save(KEY, novos);
  },

  remove(id) {
    const lista = storage.load(KEY).filter(p => Number(p.id) !== Number(id));
    storage.save(KEY, lista);
  }
};