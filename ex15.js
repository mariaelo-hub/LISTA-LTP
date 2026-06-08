class ContaBancaria {
    #saldo;

    constructor(saldo){
        this.#saldo = saldo;
    }

    depositar(valor){
        this.#saldo += valor;
    }

    sacar(valor){
        if(valor <= this.#saldo){
            this.#saldo -= valor;
        } else {
            console.log("Saldo insuficiente");
        }
    }

    getSaldo(){
        return this.#saldo;
    }

    static converterParaDolarCanadense(valor){
        return valor / 4;
    }
}