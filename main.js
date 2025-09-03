let rodar = true
const historico = []

while (rodar === true) {

    let nota = 0
    const perguntas = [
        ["1. Qual destas linguagens é mais usada para criar páginas web dinâmicas no navegador? \na) Python \nb) JavaScript \nc) C", "B" ],
        ["2. O que significa HTML? \na) Hyper Tool Modern Layout \nb) High Technology Machine Language \nc) HyperText Markup Language", "C" ],
        ["3. Em JavaScript, qual é a saída do comando: console.log(2 + 3 * 4)? \na) 20 \nb) 14 \nc) 24", "B" ],
        ["4. Em programação, uma variável serve para: \na) Guardar dados que podem mudar durante a execução do programa \nb) Escrever comentários dentro do código \nc) Repetir um bloco de instruções", "A" ],
        ["5. Qual estrutura é usada para repetir instruções várias vezes? \na) Condicional (if) \nb) Função (def) \nc) Laço (for ou while)", "C" ]
    ]

    let nome = ""
    do {
        nome = prompt("Olá, bem vindo(a) ao teste de lógica de programação do 1º Módulo do BFD - Trilha Front-End! \nPara seguir, digite seu nome:")
        if(nome === "") {
            alert("Por favor, digite uma opção válida!")
        }
    } while(nome === "")
    
    for (let i = 0; i < perguntas.length; i++) {
        //mostrar pergunta e pedir a resposta
        alert(perguntas[i][0])
        let resposta = prompt(`Qual a resposta da questão ${i+1}? Digite apenas A, B ou C`)
        // garantir que o que foi digitado seja minúsculo
        let respostaMaiuscula = resposta.trim().resposta.toUpperCase()

        // atribuição da pontuação    
        if (respostaMaiuscula == perguntas[i][1]) {
            nota += 1
            //evitar que o usuário possa digitar qualquer outra opção e voltar para a pergunta
        } else if (respostaMaiuscula != "A" && respostaMaiuscula != "B" && respostaMaiuscula != "C") {
            alert("Opção inválida! Digite apenas A, B ou C")
            i--
        }
    }

    historico.push({nome: nome,nota: nota})

    let resultado = prompt(`Parabéns ${nome} a sua nota no teste de lógica do 1º Módulo foi: ${nota} \n\nPara conferir o gabarito e finalizar o teste, digite "G"; \nPara sair, digite "S"; \nPara responder o teste novamente, pressione qualquer outra tecla.`)
    let resultadoMaiusculo = resultado.trim().resultado.toUpperCase()

    if (resultadoMaiusculo == "G") {
        let gabarito = ""
        for (let i = 0; i < perguntas.length; i++) {
            gabarito += `${i+1}. ${perguntas[i][1]}\n`
        } 
        alert(gabarito)
        rodar = false
    } else if (resultadoMaiusculo == "S") {
        alert("Obrigado, até mais (:")
        rodar = false
    }
}

if (rodar === false) {
    historico.sort((a, b) => b.nota - a.nota)
    let ranking = "Ranking dos jogadores:\n"
    for (let i = 0; i < historico.length; i++) {
        ranking += `${i+1}º - ${historico[i].nome}: ${historico[i].nota} pontos\n`
    }
    alert(ranking)
}