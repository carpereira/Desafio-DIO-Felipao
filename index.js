// Desafio do Felipão
// Classificador de Nível de Herói

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Qual seu nome? ", (nome) => {
    rl.question("Qual o nível XP alcançado? ", (nivelInput) => {

        const nivel = Number(nivelInput);
        let classificacao;

        if (nivel < 1000) {
            classificacao = "Ferro";
        } else if (nivel < 2000) {
            classificacao = "Bronze";
        } else if (nivel < 5000) {
            classificacao = "Prata";
        } else if (nivel < 7000) {
            classificacao = "Ouro";
        } else if (nivel < 8000) {
            classificacao = "Platina";
        } else if (nivel < 9000) {
            classificacao = "Ascendente";
        } else if (nivel < 10000) {
            classificacao = "Imortal";
        } else {
            classificacao = "Radiante";
        }

        console.log(
            `O Herói de nome ${nome} está no nível ${nivel} e sua classificação é ${classificacao}`
        );

        rl.close();
    });
});
