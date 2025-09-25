 import {Equipo} from "../interfaces/IEquipo"
import { Servidor } from "./Servidor";
import { Notebook} from "./Notebook";
import { Desktop } from "./Desktop";

export class EquipoFactory {
    static crearEquipo(
        tipo: string,
        nombre: string,
        ram: string,
        procesador: string
    ): Equipo {
        switch (tipo.toLowerCase()) {
            case "notebook":
                return new Notebook(nombre, ram, procesador);
            case "desktop":
                return new Desktop(nombre, ram, procesador);
            case "servidor":
                return new Servidor(nombre, ram, procesador);
            default:
                throw new Error("tipo de equipo no reconocido");
        }
    }
}

try {
    const servidor = EquipoFactory.crearEquipo(
        "servidor",
        "Dell PowerEdge",
        "32GB",
        "Xeon"
    );
    console.log(servidor.getDescripcion());

} catch (e) {
    console.log("Error:", (e as Error).message);
}