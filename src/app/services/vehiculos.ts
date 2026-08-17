import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class Vehiculos {

  private api = 'http://localhost:3000/vehiculos';

  constructor(private http: HttpClient) {}

  getVehiculos() {
    return this.http.get<any[]>(this.api);
  }

  crearVehiculo(vehiculo: any) {
    return this.http.post(this.api, vehiculo);
  }

  actualizarVehiculo(id: string | number, vehiculo: any) {
    return this.http.put(`${this.api}/${id}`, vehiculo);
  }

  eliminarVehiculo(id: string | number) {
    return this.http.delete(`${this.api}/${id}`);
  }
}