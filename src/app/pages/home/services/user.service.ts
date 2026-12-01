import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { API_URL } from '../../../api.config';

// Formato que a API devolve (definido no UserResource do Laravel).
export interface Usuario {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
}

@Injectable({ providedIn: 'root' })
export class UserService {
  #http = inject(HttpClient);

  // POST /api/users — o Laravel responde { data: { ...usuario } }
  cadastrar(name: string): Observable<Usuario> {
    return this.#http
      .post<{ data: Usuario }>(`${API_URL}/users`, { name })
      .pipe(map((resposta) => resposta.data));
  }

  listar():Observable<Usuario[]> {
    return this.#http.get<{ data: Usuario[] }>(`${API_URL}/users`)
      .pipe(map((resposta) => resposta.data));
  }
}
