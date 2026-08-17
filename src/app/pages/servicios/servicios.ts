import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  AbstractControl,
  ReactiveFormsModule,
  FormBuilder,
  ValidationErrors,
  Validators
} from '@angular/forms';
import { Vehiculos } from '../../services/vehiculos';

@Component({
  selector: 'app-servicios',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './servicios.html',
  styleUrl: './servicios.css'
})
export class Servicios {

  mensaje = '';

  formulario;

  constructor(
    private fb: FormBuilder,
    private vehiculosService: Vehiculos
  ) {
    this.formulario = this.fb.group({
      placa: ['', [Validators.required, this.validarPlaca]],
      propietario: ['', Validators.required],
      fecha: ['', Validators.required],
      servicio: ['', Validators.required],

      kilometraje: [''],
      problema: [''],
      reparacion: [''],

      aceite: [false],
      filtro: [false],
      frenos: [false],

      estado: ['pendiente']
    });
  }

  validarPlaca(control: AbstractControl): ValidationErrors | null {
    const formato = /^[A-Z]{3}-\d{4}$/;
    return formato.test(control.value || '') ? null : { placaInvalida: true };
  }

  get costo(): number {
    let total = 0;

    if (this.formulario.value.servicio === 'mantenimiento') total = 50;
    if (this.formulario.value.servicio === 'diagnostico') total = 30;
    if (this.formulario.value.servicio === 'reparacion') total = 80;

    if (this.formulario.value.aceite) total += 25;
    if (this.formulario.value.filtro) total += 15;
    if (this.formulario.value.frenos) total += 40;

    return total;
  }

  guardar() {
    if (this.formulario.invalid) {
      this.mensaje = 'Complete correctamente los campos.';
      return;
    }

    const placa = this.formulario.value.placa!;

    this.vehiculosService.getVehiculos().subscribe(vehiculos => {

      const repetido = vehiculos.some(v => v.placa === placa);

      if (repetido) {
        this.mensaje = 'La placa ya está registrada.';
        return;
      }

      let detalle = '';

      if (this.formulario.value.servicio === 'mantenimiento') {
        detalle = `Kilometraje: ${this.formulario.value.kilometraje}`;
      }

      if (this.formulario.value.servicio === 'diagnostico') {
        detalle = this.formulario.value.problema || '';
      }

      if (this.formulario.value.servicio === 'reparacion') {
        detalle = this.formulario.value.reparacion || '';
      }

      const piezas: string[] = [];

      if (this.formulario.value.aceite) piezas.push('Aceite');
      if (this.formulario.value.filtro) piezas.push('Filtro');
      if (this.formulario.value.frenos) piezas.push('Frenos');

      const vehiculo = {
        placa,
        propietario: this.formulario.value.propietario,
        fecha: this.formulario.value.fecha,
        servicio: this.formulario.value.servicio,
        detalle,
        piezas,
        estado: this.formulario.value.estado,
        costo: this.costo
      };

      this.vehiculosService.crearVehiculo(vehiculo).subscribe(() => {
        this.mensaje = 'Vehículo registrado correctamente.';

        this.formulario.reset({
          estado: 'pendiente',
          aceite: false,
          filtro: false,
          frenos: false
        });
      });
    });
  }
}