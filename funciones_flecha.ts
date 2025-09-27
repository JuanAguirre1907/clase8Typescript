const suma = (n: number): number => {
    let suma= 0;
    let detalle = "";
    for (let i = 1; i<= n; i++) {
        suma += i;
        detalle += i + (i < n ? "+" : "");
    }
    console.log(n + " -> " + suma + " (" + detalle + ")");
    return suma;
}
suma(10); 