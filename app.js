//import da biblioteca para permitir a entrada de dados pelo terminal
var readline = require('readline')

//Criando uma interface de entraada e saida de dados no terminal
var entradaDados = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

//Entrada de dados requerinte ao nome
entradaDados.question('digite seu nome: ', function(cliente){

    let nomeCliente = String(cliente).toUpperCase

    entradaDados.question('digite o nome do produto: ', function(produto){

        let nomeProduto = String(produto).toUpperCase

        entradaDados.question('insira o capital inicial', function(capitalInicial){

            let capitalI = capitalInicial

            entradaDados.question('insira a taxa de juros anual em percental (não é necessaria o simbolo de porcentagem)', function(jurosAnual){

                let jurosA = jurosAnual

                entradaDados.question('insira o numero de parcelas de juros', function(vezesJuros){

                    let vezesJ = vezesJuros

                })

            })

        })

    })

})