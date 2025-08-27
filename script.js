// Jogo 1: Adivinhe o Número
function numeroAleatorio() {
    // Gera um número aleatório entre 1 e 20
    const numeroSecreto = Math.floor(Math.random() * 20) + 1;
    let palpite;
    // Loop até que o usuário adivinhe o número
    do {
        palpite = parseInt(prompt("Adivinhe um número entre 1 e 20:"));
        // Dicas para o usuário
        if (palpite > numeroSecreto) {
            alert("Muito alto");
        } else if (palpite < numeroSecreto) {
            alert("Muito baixo!");
        }
    } while (palpite !== numeroSecreto);
    // Mensagem de sucesso
    alert("Você adivinhou o número!");
}

// Jogo 2: Pedra, Papel ou Tesoura
function pedraPapelTesoura() {
    // Opções disponíveis
    const opcoes = ["Pedra", "Papel", "Tesoura"];
    // Escolha do usuário
    const escolhaUsuario = prompt("Escolha: Pedra, Papel ou Tesoura?");
    // Escolha aleatória do computador
    const escolhaComputador = opcoes[Math.floor(Math.random() * opcoes.length)];
    let resultado;

    // Determina o resultado do jogo
    if (escolhaUsuario === escolhaComputador) {
        resultado = "Empate!";
    } else if (
        (escolhaUsuario === "Pedra" && escolhaComputador === "Tesoura") ||
        (escolhaUsuario === "Papel" && escolhaComputador === "Pedra") ||
        (escolhaUsuario === "Tesoura" && escolhaComputador === "Papel")
    ) {
        resultado = "Você ganhou!";
    } else {
        resultado = "Você perdeu!";
    }
    // Exibe o resultado
    alert(`Você escolheu: ${escolhaUsuario}\nComputador escolheu: ${escolhaComputador}\nResultado: ${resultado}`);
}

// Jogo 3: Tabuada
function tabuada() {
    // Solicita um número ao usuário
    const numero = parseInt(prompt("Digite um número para ver a tabuada:"));
    let resultado = "";
    // Gera a tabuada de 1 a 10
    for (let i = 1; i <= 10; i++) {
        resultado += `${numero} x ${i} = ${numero * i}\n`;
    }
    // Exibe a tabuada
    alert(resultado);
}

// Jogo 4: Triângulo de Asteriscos
function trianguloAsteriscos() {
    // Solicita o número de linhas ao usuário
    const linhas = parseInt(prompt("Digite o número de linhas:"));
    let resultado = "";
    // Gera o triângulo de asteriscos
    for (let i = 1; i <= linhas; i++) {
        resultado += "*".repeat(i) + "\n"; // Adiciona a linha de asteriscos
    }
    // Exibe o triângulo
    alert(resultado);
}

// Jogo 5: Soma da Série
function somaSerie() {
    // Solicita a quantidade de termos ao usuário
    const termos = parseInt(prompt("Digite a quantidade de termos:"));
    let soma = 0;
    let serie = "";
    let termoAtual = 1;

    // Gera a série e calcula a soma
    for (let i = 1; i <= termos; i++) {
        serie += termoAtual; // Adiciona o termo atual à série
        soma += termoAtual; // Adiciona o termo atual à soma
        termoAtual = termoAtual * 10 + 1; // Gera o próximo termo (1, 11, 111, ...)
        if (i < termos) serie += " + "; // Adiciona o símbolo de soma
    }
    // Exibe a série e a soma
    alert(`Série: ${serie}\nA soma é: ${soma}`);
}
