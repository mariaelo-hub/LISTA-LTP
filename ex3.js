class Produto {
    static totalProdutos = 0;

    constructor(nome, preço, quantidade){
        this.nome = nome;
        this.preço = preço;
        this.quantidade = quantidade;
        Produto.totalProdutos ++;

    }
    static obterTotal(){
        return Produto.totalProdutos;

    }
    calcularValorEstoque(){
        return this.preço * this.quantidade;
    }
}