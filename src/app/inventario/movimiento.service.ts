import { Movimiento } from './../models/movimiento.model';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({
    providedIn: 'root'
})
export class MovimientoService {
    private apiUrl = 'http://localhost:3000/api/movimientos';

    constructor(private http: HttpClient) { }

    getMovimientos(): Observable<Movimiento[]> {
        return this.http.get<Movimiento[]>(this.apiUrl);
    }

    agregarMovimiento(mov: Movimiento): Observable<Movimiento> {
        return this.http.post<Movimiento>(this.apiUrl, mov);
    }

      editarMovimiento(mov: Movimiento): Observable<Movimiento> {
        return this.http.put<Movimiento>(`${this.apiUrl}/${mov._id}`, mov);
      }

    eliminarMovimiento(id: string): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
