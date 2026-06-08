class Forma {
    calcularArea() {
        throw new Error("Método abstrato!");
    }
}

class Circulo extends Forma {
    constructor(raio) {
        super();
        this.raio = raio;
    }

    calcularArea() {
        return Math.PI * this.raio ** 2;
    }
}

class Retangulo extends Forma {
    constructor(largura, altura) {
        super();
        this.largura = largura;
        this.altura = altura;
    }

    calcularArea() {
        return this.largura * this.altura;
    }
}

class Triangulo extends Forma {
    constructor(base, altura) {
        super();
        this.base = base;
        this.altura = altura;
    }

    calcularArea() {
        return (this.base * this.altura) / 2;
    }
}

const circulo = new Circulo(5);
console.log(circulo.calcularArea());

const retangulo = new Retangulo(10, 5);
console.log(retangulo.calcularArea());

const triangulo = new Triangulo(8, 4);
console.log(triangulo.calcularArea());