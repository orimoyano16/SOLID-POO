abstract class FormaA {
    abstract calcularArea(): number;
}

class RectanguloA extends FormaA {
    constructor(public ancho: number, public alto: number) {
        super();
    }
    
    calcularArea(): number {
        return this.ancho * this.alto;
    }
}

class Cuadrado extends FormaA {
    constructor(public lado: number) {
        super();
    }
    
    calcularArea(): number {
        return this.lado ** 2; // También puedes usar Math.pow(this.lado, 2)
    }
}

// Ahora ambas clases son sustituibles
function calcularAreaTotal(formas: FormaA[]): number {
    // Usamos reduce() como alternativa a la función sum() de Python
    return formas.reduce((total, forma) => total + forma.calcularArea(), 0);
}

// Uso
const formas1: FormaA[] = [
    new RectanguloA(5, 4), 
    new Cuadrado(3)
];

const areaTotalx= calcularAreaTotal(formas1);
console.log(`Área total: ${areaTotalx}`);