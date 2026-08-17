import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Vehiculos as VehiculosService } from '../../services/vehiculos';

@Component({
  selector: 'app-vehiculos',
  imports: [CommonModule],
  templateUrl: './vehiculos.html',
  styleUrl: './vehiculos.css'
})
export class Vehiculos {

  vehiculos: any[] = [];
  mensaje = '';

  constructor(
    private vehiculosService: VehiculosService,
    private cdr: ChangeDetectorRef
  ) {
    this.cargarVehiculos();
  }

  cargarVehiculos() {
    this.vehiculosService.getVehiculos().subscribe(datos => {
      this.vehiculos = datos;
      this.cdr.detectChanges();
    });
  }

  cambiarEstado(vehiculo: any) {
    const nuevoEstado =
      vehiculo.estado === 'en proceso' ? 'finalizado' : 'en proceso';

    const actualizado = {
      ...vehiculo,
      estado: nuevoEstado
    };

    this.vehiculosService.actualizarVehiculo(
      vehiculo.id,
      actualizado
    ).subscribe(() => {
      this.mensaje = 'Estado actualizado.';
      this.cargarVehiculos();
    });
  }

  eliminar(vehiculo: any) {

    if (vehiculo.estado === 'en proceso') {
      this.mensaje =
        'No se puede eliminar el vehículo porque tiene un servicio en proceso.';
      return;
    }

    this.vehiculosService.eliminarVehiculo(vehiculo.id).subscribe(() => {
      this.mensaje = 'Vehículo eliminado.';
      this.cargarVehiculos();
    });
  }
}