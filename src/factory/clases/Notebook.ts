 import {Equipo} from "../interfaces/IEquipo"



export class Notebook implements Equipo {
    constructor(
        private nombre: string,
        private ram: string,
        private procesador: string
    ) {}

    getDescripcion(): string {
        return `Tipo: Notebook, Nombre: ${this.nombre}, RAM: ${this.ram}, Procesador: ${this.procesador}`;
    }
}