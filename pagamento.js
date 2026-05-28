function renderizarTelaDePagamento() {
    console.log("Resumo do pedido");

    if (habilitarCupomDesconto) {
        console.log("Mostrar campo Cupom de Desconto");
    }

    if (habilitarPagamentoPix) {
        console.log("Mostrar botão Pagar com PIX");
    } else {
        console.log("Mostrar botão Pagar com Cartão");
    }
}