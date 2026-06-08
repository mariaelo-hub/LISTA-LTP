class Usuario {
    #senha;

    constructor(nome, senha) {
        this.nome = nome;
        this.#senha = senha;
    }

    autenticar(senha) {
        return senha === this.#senha;
    }

    alterarSenha(senhaAtual, novaSenha) {
        if (senhaAtual === this.#senha) {
            this.#senha = novaSenha;
            console.log("Senha alterada!");
        } else {
            console.log("Senha incorreta!");
        }
    }
}

const user = new Usuario("Carlos", "1234");

console.log(user.autenticar("1234"));
user.alterarSenha("1234", "abcd");