function calcularAreaTriangulo(base, altura) {

    return (base * altura) / 2;

}

const baseDoTriangulo = 10;
const alturaDoTriangulo = 5;
const areaCalculada = calcularAreaTriangulo(baseDoTriangulo, alturaDoTriangulo);

console.log(`A área do triângulo com base ${baseDoTriangulo} e altura ${alturaDoTriangulo} é: ${areaCalculada}`);