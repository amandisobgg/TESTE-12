export default class Produto {
  constructor(nome, preco, estoque, categoria, descricao) {
    this.id = Date.now();
    this.nome = nome;
    this.preco = preco;
    this.estoque = estoque;
    this.categoria = categoria;
    this.descricao = descricao;
  }

  // Novo Método 1: Adicionar itens ao estoque
  adicionarEstoque(quantidade) {
    this.estoque += quantidade;
    console.log(`Estoque de ${this.nome} atualizado para ${this.estoque}`);
  }

  // Novo Método 2: Aplicar um desconto percentual
  aplicarDesconto(percentual) {
    const fatorDesconto = 1 - (percentual / 100);
    this.preco *= fatorDesconto;
    // Opcional: Arredondar para duas casas decimais
    this.preco = parseFloat(this.preco.toFixed(2)); 
    console.log(`Novo preço de ${this.nome}: R$ ${this.preco}`);
  }
}
