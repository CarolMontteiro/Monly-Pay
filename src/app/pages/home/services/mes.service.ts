import { Injectable, signal } from "@angular/core";
import { Mes } from "../interface/Mes.interface";


@Injectable({providedIn: 'root'})
export class MesService {
     #meses = signal<Mes[]>(this.#load());
     public meses = this.#meses.asReadonly();
   
     #load(): Mes[] {
       return JSON.parse(localStorage.getItem('@my-card') || '[]');
     }
     
     #persist(items: Mes[]) {
       localStorage.setItem('@my-card', JSON.stringify(items))
     }
   
     addMes(mes: Mes) {
       console.log(mes);
       this.#meses.update(items => {
         const updated = [...items, mes];
         this.#persist(updated);
         return updated;
       });
     }
     
     removerMes(id: string) {
       // 
     }
}
