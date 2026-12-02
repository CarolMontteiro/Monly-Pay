import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { API_URL } from '../api.config';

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

  // GET /api/users — o Laravel responde { data: [ ...usuarios ] }
  listar(): Observable<Usuario[]> {
    return this.#http
      .get<{ data: Usuario[] }>(`${API_URL}/users`)
      .pipe(map((resposta) => resposta.data));
  }

  // POST /api/users — o Laravel responde { data: { ...usuario } }
  cadastrar(name: string): Observable<Usuario> {
    return this.#http
      .post<{ data: Usuario }>(`${API_URL}/users`, { name })
      .pipe(map((resposta) => resposta.data));
  }

  // PATCH /api/users/{id} — renomeia (rota ainda será criada no back)
  atualizar(id: number, name: string): Observable<Usuario> {
    return this.#http
      .patch<{ data: Usuario }>(`${API_URL}/users/${id}`, { name })
      .pipe(map((resposta) => resposta.data));
  }

  // POST /api/users/excluir — exclui um ou vários de uma vez (rota ainda será criada no back)
  excluirVarios(ids: number[]): Observable<void> {
    return this.#http.post<void>(`${API_URL}/users/excluir`, { ids });
  }
}
