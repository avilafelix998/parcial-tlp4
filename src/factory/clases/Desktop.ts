 import {Equipo} from "../interfaces/IEquipo"

export class Desktop implements Equipo {
    constructor(
        private nombre: string,
        private ram: string,
        private procesador: string
    ) {}

    getDescripcion(): string {
        return `Tipo: Desktop, Nombre: ${this.nombre}, RAM: ${this.ram}, Procesador: ${this.procesador}`;
    }
}