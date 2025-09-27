class Persona {
    
    captura(nombre: string, edad: number, estatura?:number): void {

        if (estatura === undefined) {
            console.log(nombre + " tiene " + edad + " años y mide ");
        } else {

            console.log(nombre + " tiene " + edad + " años y mide " +  estatura + " mts");
        }
        
    }       
}

const persona = new Persona();
console.log(persona.captura("Juan", 30, 1.80));