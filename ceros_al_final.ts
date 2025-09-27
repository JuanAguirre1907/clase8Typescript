function moverCerosAlFinal(arreglo: number[]): void {
    let indice = 0;

    for (let i = 0; i < arreglo.length; i++) {
        if (arreglo[i] !== 0) {
            
            [arreglo[indice], arreglo[i]] = [arreglo[i], arreglo[indice]];
            indice++;
        }
    }
}

const arreglo = [0, 5, 0, 0, 1, 4, 0];
moverCerosAlFinal(arreglo);
console.log("[" + arreglo + "]");