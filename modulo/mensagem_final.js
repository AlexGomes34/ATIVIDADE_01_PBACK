/************************************
 * Objetivo: Criar uma função para exibir a mensagem final
 * Autor: ALEX HENRIQUE DA CRUZ GOMES
 * Data: 06/08/25
 * Versão: 1.0
 */

//cria a função para realizar a construção da mensagem de saída de dados
function saidaDados(cliente, produto, capitalInicial, vezesJuros, montanteFinal){
    
    let empresa = 'Viva Moda'
    let nomeCliente = cliente
    let nomeProduto = produto
    let capitalI = capitalInicial
    let vezesJ = vezesJuros
    let montante = montanteFinal

    let saida_dados = `******************* ${empresa} ******************* \n
Muito obrigado por realizar a sua compra conosco Sr(a) ${nomeCliente}.\n
A compra do produto ${nomeProduto}, tem um valor de: ${capitalI}.\n
A sua compra será parcelada em ${vezesJ} vezes e o Sr(a) pagará: ${montante}\n
Muito obrigado por escolher a ${empresa}.\n
*******************************************************`

return saida_dados
}

module.exports = {

    saidaDados

}