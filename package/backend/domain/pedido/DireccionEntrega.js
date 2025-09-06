export class DireccionEntrega {
    
    constructor(calle, altura, piso, departamento, codigoPostal, ubicacion) {
        this.calle = calle;               // String
        this.altura = altura;             // Int
        this.piso = piso;                 // Int
        this.departamento = departamento; // String
        this.codigoPostal = codigoPostal; // String
        this.ubicacion = ubicacion;       // Ubicacion
    }
}