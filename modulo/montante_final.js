/********************************************************
 * Objetivo: Arquivo criado para realizar os calculos de juros composto
 * Autor: ALEX HENRIQUE DA CRUZ GOMES
 * Data: 06/08/25
 * Versão: 1.0
 * 
 ********************************************************/

//cria a função para realizar o calculo de juros composto resultando no montante final
function calcularJuros(capitalInicial, jurosAnual, vezesJuros, anos){

    let capitalI = capitalInicial
    let jurosA = jurosAnual / 100
    let vezesJ = vezesJuros
    let numeroAnos = anos

    let montanteFinal = capitalI * Math.pow((1 + (jurosA / vezesJ)), vezesJ * numeroAnos)

    return Number(montanteFinal).toFixed(2)
}
//console.log(calcularJuros(1200, 2, 30, 3))
module.exports = {

    calcularJuros

}