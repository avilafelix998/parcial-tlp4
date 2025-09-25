class Configuracion {
    private static instancia: Configuracion;
    private modo: string;

    private constructor() {
        this.modo = "producción";
    }

    static getInstancia(): Configuracion {
        if (!Configuracion.instancia) {
            Configuracion.instancia = new Configuracion();
        }
        return Configuracion.instancia;
    }

    getModo(): string {
        return this.modo;
    }
}

const config1 = Configuracion.getInstancia();
const config2 = Configuracion.getInstancia();

console.log(config1.getModo()); 
console.log(config1 === config2); 