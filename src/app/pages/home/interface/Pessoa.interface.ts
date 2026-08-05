import { Cartao } from "./Cartao.interface";

export interface Pessoa {
     id: string;
     nome: string;
     cartoes: Cartao[];

}