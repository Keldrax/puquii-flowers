import { CategoryArreglo } from "../models/categoryArreglo";

export interface ArregloFloral {
    id: string;
    nombre: string;
    precio: number;
    moneda: string;
    descripcion: string;
    categoria: Exclude<CategoryArreglo, 'todos'>;
    imagen?: string;
    textoImagenPlaceholder?: string;
}