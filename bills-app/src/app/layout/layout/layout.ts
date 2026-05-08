import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Expense {
  id: number;
  descripcion: string;
  monto: number;
  fecha: string;
  categoria: string;
}

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './layout.html',
  styleUrls: ['./layout.css']
})
export class LayoutComponent {

  mostrarFormulario = false;

  editando = false;

  gastoEditandoId: number | null = null;

  nuevoGasto: Expense = {
    id: 0,
    descripcion: '',
    monto: 0,
    fecha: '',
    categoria: ''
  };

  gastos: Expense[] = [
    {
      id: 1,
      descripcion: 'Alquiler apartamento',
      monto: 1200,
      fecha: '2024-05-31',
      categoria: 'Vivienda'
    },
    {
      id: 2,
      descripcion: 'Supermercado',
      monto: 250,
      fecha: '2024-06-04',
      categoria: 'Alimentación'
    }
  ];

  abrirFormulario() {
    this.mostrarFormulario = true;
  }

  cerrarFormulario() {

    this.mostrarFormulario = false;

    this.editando = false;

    this.gastoEditandoId = null;

    this.limpiarFormulario();
  }

  agregarGasto() {

    if (this.editando) {

      const index = this.gastos.findIndex(
        g => g.id === this.gastoEditandoId
      );

      if (index !== -1) {

        this.gastos[index] = {
          ...this.nuevoGasto,
          id: this.gastoEditandoId!
        };
      }

    } else {

      const gasto: Expense = {
        ...this.nuevoGasto,
        id: this.gastos.length + 1
      };

      this.gastos.push(gasto);
    }

    this.cerrarFormulario();
  }

  editarGasto(gasto: Expense) {

    this.editando = true;

    this.mostrarFormulario = true;

    this.gastoEditandoId = gasto.id;

    this.nuevoGasto = { ...gasto };
  }

  eliminarGasto(id: number) {

    this.gastos = this.gastos.filter(
      gasto => gasto.id !== id
    );
  }

  limpiarFormulario() {

    this.nuevoGasto = {
      id: 0,
      descripcion: '',
      monto: 0,
      fecha: '',
      categoria: ''
    };
  }
}
