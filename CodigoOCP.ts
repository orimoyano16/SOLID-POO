// En TypeScript usamos 'abstract class' en lugar de importar ABC
abstract class Forma {
    abstract calcularArea(): number;
}

class Circulo extends Forma {
    constructor(public radio: number) {
        super(); // Obligatorio en TypeScript al heredar de una clase (incluso abstracta)
    }
    
    calcularArea(): number {
        return 3.1416 * (this.radio ** 2);
    }
}

class Rectangulo extends Forma {
    constructor(public ancho: number, public alto: number) {
        super();
    }
    
    calcularArea(): number {
        return this.ancho * this.alto;
    }
}

class Triangulo extends Forma {
    constructor(public base: number, public altura: number) {
        super();
    }
    
    calcularArea(): number {
        return (this.base * this.altura) / 2;
    }
}

class CalculadoraArea {
    calcularAreaTotal(formas: Forma[]): number {
        // Utilizamos reduce para sumar todas las áreas (el equivalente a sum() en Python)
        return formas.reduce((total, forma) => total + forma.calcularArea(), 0);
    }
}

// Uso - Ahora podemos agregar nuevas formas sin modificar CalculadoraArea
const formas: Forma[] = [
    new Circulo(5),
    new Rectangulo(4, 6),
    new Triangulo(3, 8)
];

const calculadora = new CalculadoraArea();
const areaTotal = calculadora.calcularAreaTotal(formas);

console.log(`Área total: ${areaTotal}`);