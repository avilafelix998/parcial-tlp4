interface Observer {
    actualizar(equipo: Equipo): void;
}

export class Equipo {
    private observadores: Observer[] = [];
    private estado: string = "operativo";

    constructor(public nombre: string) {}

    agregarObservador(obs: Observer) {
        this.observadores.push(obs);
    }

    cambiarEstado(nuevoEstado: string) {
        this.estado = nuevoEstado;
        this.notificar();
    }

    getEstado() {
        return this.estado;
    }

    private notificar() {
        for (const obs of this.observadores) {
            obs.actualizar(this);
        }
    }
}

class Soporte implements Observer {
    actualizar(equipo: Equipo): void {
        console.log(`Soporte notificado: ${equipo.nombre} ha cambiado su estado a ${equipo.getEstado()}`);
    }
}

const equipo = new Equipo("Notebook HP");
const soporte = new Soporte();

equipo.agregarObservador(soporte);
equipo.cambiarEstado("en reparación");
