import { Compra } from "./compra.interface";

export interface Cartao {
     id:string;
     nome:string;
     compras: Compra[];
}