
export class Pais{
    constructor(pais) {
        this.pais = pais;
    }
}

export const schemaPais = {
    pais: { type: String, required: true }
};