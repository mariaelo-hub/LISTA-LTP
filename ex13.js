class Endereco {
    constructor(rua, cidade, cep){
        this.rua = rua;
        this.cidade = cidade;
        this.cep = cep;
    }
}

class Contato {
    constructor(telefone, email){
        this.telefone = telefone;
        this.email = email;
    }
}

class PerfilUsuario {
    constructor(nome, endereco, contato){
        this.nome = nome;
        this.endereco = endereco;
        this.contato = contato;
    }

    exibirPerfil(){
        console.log(`Nome: ${this.nome}`);
        console.log(`Rua: ${this.endereco.rua}`);
        console.log(`Telefone: ${this.contato.telefone}`);
    }
}