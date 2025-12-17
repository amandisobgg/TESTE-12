// src/model/vendedor.js
export default class Vendedor {
  constructor({
    id = null,
    nome = "",
    cpf = "",
    email = "",
    telefone = "",
    cep = "",
    logradouro = "",
    bairro = "",
    cidade = "",
    uf = "",
    cargo = "",
    salario = 0,
    admissao = "",
  } = {}) {
    this.id = id ?? Date.now();
    this.nome = nome;
    this.cpf = cpf;
    this.email = email;
    this.telefone = telefone;
    this.cep = cep;
    this.logradouro = logradouro;
    this.bairro = bairro;
    this.cidade = cidade;
    this.uf = uf;
    this.cargo = cargo;
    this.salario = salario;
    this.admissao = admissao;
  }
}