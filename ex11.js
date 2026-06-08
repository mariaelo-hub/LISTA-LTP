class Livro {
    constructor(titulo) {
        this.titulo = titulo;
    }

    toString() {
        return `Livro: ${this.titulo}`;
    }
}

class Filme {
    constructor(titulo) {
        this.titulo = titulo;
    }

    toString() {
        return `Filme: ${this.titulo}`;
    }
}

class Musica {
    constructor(titulo) {
        this.titulo = titulo;
    }

    toString() {
        return `Música: ${this.titulo}`;
    }
}

let itens = [
    new Livro("Dom Casmurro"),
    new Filme("Vingadores"),
    new Musica("Imagine")
];

for(let item of itens){
    console.log(item.toString());
}