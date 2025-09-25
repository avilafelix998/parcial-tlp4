import { Equipo } from "../interfaces/IEquipo";

export class Servidor implements Equipo {
    constructor(
        private nombre: string,
        private ram: string,
        private procesador: string
    ) {}

    getDescripcion(): string {
        return `Tipo: Servidor, Nombre: ${this.nombre}, RAM: ${this.ram}, Procesador: ${this.procesador}`;
    }
}