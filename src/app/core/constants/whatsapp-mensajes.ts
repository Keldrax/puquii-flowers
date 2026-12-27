export class WhatsAppMensajes {
    // Mensajes fijos reutilizables en distintos componentes
    static readonly INFO_GENERAL =
        'Hola, quisiera que me des más información de tus ramos.';

    static readonly PEDIDO_PERSONALIZADO =
        'Hola, quiero consultar por un arreglo o ramo personalizado.';

    static readonly ENVIOS_Y_RECOJO =
        'Hola, quisiera consultar sobre envíos a todo el Perú / Shalom o recojo cercano.';

    // Mensaje dinámico cuando el cliente pide un arreglo específico
    static porArreglo(nombre: string, descripcion: string, precioFormateado: number): string {
        const lineasLista = (descripcion ?? '')
            .replace(/\\n/g, '\n')
            .split(/\r?\n/)
            .map((linea) => linea.trim())
            .filter((linea) => linea.length > 0)
            .map((linea) => `• ${linea}`)
            .join('\n');
        const detalleTexto = lineasLista ? `\n${lineasLista}` : ' Sin detalle';

        return `Hola, me gustaría pedir el arreglo "${nombre}" con detalle:${detalleTexto}\nPrecio: ${precioFormateado.toFixed(2)}`;
    }

    // Construye el enlace listo para <a [href]="...">
    static crearUrl(telefono: string, mensaje: string): string {
        return `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
    }
}