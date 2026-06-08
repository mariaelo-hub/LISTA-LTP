class Veiculo {
    constructor(marca, modelo, velocidade) {
        this.marca = marca;
        this.modelo = modelo;
        this.velocidade = velocidade;
    }

    acelerar() {
        this.velocidade += 10;
    }

    frear() {
        this.velocidade -= 10;
    }
}

class Carro extends Veiculo {
    constructor(marca, modelo, velocidade, combustivel, litrosNoTanque) {
        super(marca, modelo, velocidade);

        this.combustivel = combustivel;
        this.litrosNoTanque = litrosNoTanque;
    }
}

class CarroEletrico extends Carro {
    constructor(marca, modelo, velocidade, bateriaKwh) {
        super(marca, modelo, velocidade, "Elétrico", 0);

        this.bateriaKwh = bateriaKwh;
    }

    acelerar() {
        if (this.bateriaKwh > 0) {
            this.velocidade += 20;
            this.bateriaKwh -= 5;
        } else {
            console.log("Bateria vazia!");
        }
    }
}

const tesla = new CarroEletrico("Tesla", "Model S", 0, 100);

tesla.acelerar();

console.log(tesla.velocidade);
console.log(tesla.bateriaKwh);