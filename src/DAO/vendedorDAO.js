// src/DAO/vendedorDAO.js
import storage from '../services/storageService';

const KEY = 'vendedores';

export default {
  findAll() {
    return storage.load(KEY);
  },

  findById(id) {
    const lista = storage.load(KEY);
    return lista.find((v) => Number(v.id) === Number(id));
  },

  save(vendedor) {
    let lista = storage.load(KEY);
    /*if (vendedor.id) {
      lista = lista.map((v) =>
        Number(v.id) === Number(vendedor.id) ? vendedor : v
      );
    } else {*/
      console.log(vendedor);
      vendedor.id = Date.now();
      lista.push(vendedor);
    //}
    storage.save(KEY, lista);
    return vendedor;
  },

  remove(id) {
    const lista = storage.load(KEY).filter((v) => Number(v.id) !== Number(id));
    storage.save(KEY, lista);
  },
};
