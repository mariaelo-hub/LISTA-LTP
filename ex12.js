class Pagamento {
    constructor(valor){
        this.valor = valor;
    }

    processar(){
        console.log("Pagamento processado");
    }
}

class CartaoCredito extends Pagamento {
    constructor(valor, parcelas){
        super(valor);
        this.parcelas = parcelas;
    }

    processar(){
        console.log(`Cartão: R$ ${this.valor}`);
    }
}

class Pix extends Pagamento {
    constructor(valor, chavePix){
        super(valor);
        this.chavePix = chavePix;
    }

    processar(){
        console.log(`Pix: R$ ${this.valor}`);
    }
}

class Boleto extends Pagamento {
    constructor(valor, codigo){
        super(valor);
        this.codigo = codigo;
    }

    processar(){
        console.log(`Boleto: R$ ${this.valor}`);
    }
}

function processarTodos(pagamentos){
    for(let pagamento of pagamentos){
        pagamento.processar();
    }
}