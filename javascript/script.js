var conta = document.getElementById('conta');
var gorjeta = document.getElementById('gorjeta');
var total = document.getElementById('total')

function calcular() {
    c = Number(conta.value)
    g = Number(gorjeta.value)
    res = c * g / 100
    res = res + c
    document.getElementById('total').innerHTML = res.toFixed(2);
}