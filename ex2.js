class ContaBancaria {
    constructor (numero, titular, saldo) {
        this.numero = numero;
        this.titular = titular;
        this.saldo = saldo;

    }
    depositar(valor){
        return this.saldo + valor
    }
    sacar(valor){
        return this.saldo - valor
    }
    exibirsaldo () {
        return this.saldo
    }
}