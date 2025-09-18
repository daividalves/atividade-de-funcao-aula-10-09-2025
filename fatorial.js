function calcularFatorial(n) {

    if (n < 0)
        return 'Fatorial de números negativos não existe.';

    let fatorial = 1;

    while (n > 0) {
        fatorial *= n--;
    }

    return fatorial;

}

let numero = 5;
let resultado = calcularFatorial(numero);

console.log("O fatorial de", numero, "é:", resultado);