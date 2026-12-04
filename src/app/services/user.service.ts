import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { API_URL } from '../api.config';

export interface Usuario {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
}

@Injectable({ providedIn: 'root' })
export class UserService {
  #http = inject(HttpClient);

  listar(): Observable<Usuario[]> {
    return this.#http
      .get<{ data: Usuario[] }>(`${API_URL}/users`)
      .pipe(map((resposta) => resposta.data));
  }

  cadastrar(name: string): Observable<Usuario> {
    return this.#http
      .post<{ data: Usuario }>(`${API_URL}/users`, { name })
      .pipe(map((resposta) => resposta.data));
  }

  atualizar(id: number, name: string): Observable<Usuario> {
    return this.#http
      .patch<{ data: Usuario }>(`${API_URL}/users/${id}`, { name })
      .pipe(map((resposta) => resposta.data));
  }

  excluirVarios(ids: number[]): Observable<void> {
    return this.#http.post<void>(`${API_URL}/users/excluir`, { ids });
  }
}
