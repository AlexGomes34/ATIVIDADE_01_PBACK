/****************************************
 * Objetivo: app que realiza o calculo de juros composto
 * Autor: ALEX HENRIQUE DA CRUZ GOMES
 * Data: 06/08/25
 * Versão: 1.0
 ****************************************/
const MESSAGE_ERROR_EMPTY = 'ERRO: NÃO FOI POSSIVEL CALCULAR O MONTANTE, VERIFIQUE SE OS CAMPOS FORAM PREENCHIDOS'
const MESSAGE_ERROR_OUT_OF_RANGE = 'ERRO: OS VALORES ADQUIRIDOS SÃO MENORES QUE 0'
const MESSAGE_ERROR_NAN = 'ERRO: NÃO É POSSIVEL PROCESSAR O CALCULO COM LETRAS. DEVE SE COLOCAR ALGARISMOS ACIMA DE 0'
const MESSAGE_ERROR_NOT_NAN = 'ERRO: O NOME DIGITADO CONTEM ALGARISMOS QUE NAO SAO LETRAS'

//Import da biblioteca para calcular o montante final e para exibir a mensagem de saida de dados
const montante = require('./modulo/montante_final.js')
const saidaDados = require('./modulo/mensagem_final.js')

//import da biblioteca para permitir a entrada de dados pelo terminal
var readline = require('readline')

//Criando uma interface de entraada e saida de dados no terminal
var entradaDados = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

//Entrada de dados requerinte ao nome do cliente
entradaDados.question('digite seu nome: ', function(cliente){

    let nomeCliente = String(cliente).toUpperCase

    //Entrada de dados requerinte ao nome do produto
    entradaDados.question('digite o nome do produto: ', function(produto){

        let nomeProduto = String(produto).toUpperCase

        //entrada de dados requerinte ao valor da capital
        entradaDados.question('insira o capital inicial: ', function(capitalInicial){

            let capitalI = capitalInicial

            //entrada de dados requerinte a porcentagem de juros
            entradaDados.question('insira a taxa de juros anual em percental (não é necessaria o simbolo de porcentagem): ', function(jurosAnual){

                let jurosA = jurosAnual

                //entrada de dados requerinte ao numero de parcelas
                entradaDados.question('insira o numero de parcelas de juros: ', function(vezesJuros){

                    let vezesJ = vezesJuros

                    //entrada de dados requerinte ao numero de anos
                    entradaDados.question('insira o tempo em anos (1,2,3...): ', function(anos){

                        let numeroAnos = anos

                        if(nomeCliente == '' || nomeProduto == '' || capitalI == '' || jurosA == '' || vezesJ == '' || numeroAnos == ''){
                            console.log(MESSAGE_ERROR_EMPTY)
                        }else if(Number(capitalI) < 0   ||
                                 Number(jurosA) < 0     ||
                                 Number(vezesJ) < 0     ||
                                 Number(numeroAnos) < 0 
                        ){
                            console.log(MESSAGE_ERROR_OUT_OF_RANGE)
                        }else if(isNaN(capitalI) || isNaN(jurosA) || isNaN(vezesJ) || isNaN(numeroAnos)){
                            console.log(MESSAGE_ERROR_NAN)
                        }else if(!isNaN(nomeCliente) || !isNaN(nomeProduto)){
                            console.log(MESSAGE_ERROR_NOT_NAN)
                        }else{

                            //chama a função para realizar o calculo do montante
                            let montanteFinal = montante.calcularJuros(capitalI, jurosA, vezesJ, numeroAnos)

                            //chama a função para realizar a saida de dados finais da operação
                            let mensagem = saidaDados.saidaDados(cliente, produto, capitalInicial, vezesJuros, montanteFinal)

                            if(mensagem){
                                console.log(mensagem)
                            }

                        }

                    })

                })

            })

        })

    })

})