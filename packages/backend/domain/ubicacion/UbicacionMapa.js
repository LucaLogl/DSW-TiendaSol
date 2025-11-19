
export class UbicacionMapa {

    constructor(ciudad, provincia, pais) {
        this.ciudad = ciudad;
        this.provincia = provincia;
        this.pais = pais;
    }
}

export const schemaUbicacionMapa = {
    ciudad: { type: String, required: true },
    provincia : { type: String, required: false },
    pais: { type: String, required: true }
}