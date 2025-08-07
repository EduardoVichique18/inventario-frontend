export interface Movimiento {
    _id?: string;
    tipo: 'entrada' | 'salida';
   producto: string | { _id: string; nombre?: string };

    lote: string;          // Referencia al _id del lote
    cantidad: number;
    fecha: Date;
    observaciones?: string;
}
