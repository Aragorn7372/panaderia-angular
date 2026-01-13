import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Producto {
  nombre: string;
  precio: number;
}

interface ItemCompra {
  nombre: string;
  precio: number;
  cantidad: number;
  total: number;
}

@Component({
  selector:  'app-root',
  imports: [RouterOutlet, CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('panaderia');

  // Productos disponibles
  productos:  { [key: string]: number } = {
    "Pistola": 0.45,
    "Baguette": 0.55,
    "Chapata": 0.65,
    "Pan de molde": 1.20,
    "Croissant": 0.90
  };

  // Array de nombres de productos para el select
  productosArray: string[] = [];

  // Variables del formulario
  productoSeleccionado: string = '';
  precioActual: number = 0;
  cantidad: number = 1;

  // Lista de compra
  listaCompra: ItemCompra[] = [];

  // Total general
  totalGeneral: number = 0;

  ngOnInit(): void {
    // Cargar los productos disponibles
    this.productosArray = Object.keys(this.productos);

    // Seleccionar el primer producto por defecto
    if (this.productosArray.length > 0) {
      this.productoSeleccionado = this.productosArray[0];
      this.actualizarPrecio();
    }
  }

  /**
   * Actualiza el precio del producto seleccionado
   */
  actualizarPrecio(): void {
    this.precioActual = this. productos[this.productoSeleccionado];
  }

  /**
   * Añade o suma productos a la lista
   */
  agregarProducto(): void {
    if (this.cantidad <= 0) return;

    const nombre = this.productoSeleccionado;
    const precio = this.productos[nombre];

    // Buscar si el producto ya existe en la lista
    const itemExistente = this.listaCompra.find(item => item.nombre === nombre);

    if (itemExistente) {
      // Si existe, actualizar cantidad y total
      itemExistente.cantidad += this. cantidad;
      itemExistente.total = itemExistente.precio * itemExistente.cantidad;
    } else {
      // Si no existe, crear nuevo item
      const nuevoItem: ItemCompra = {
        nombre:  nombre,
        precio: precio,
        cantidad: this.cantidad,
        total: precio * this. cantidad
      };
      this. listaCompra.push(nuevoItem);
    }

    // Actualizar total general
    this.actualizarTotalGeneral();

    // Resetear cantidad a 1
    this.cantidad = 1;
  }

  /**
   * Elimina un producto de la lista
   */
  eliminarProducto(index: number): void {
    this.listaCompra.splice(index, 1);
    this.actualizarTotalGeneral();
  }

  /**
   * Actualiza el precio total de todos los productos
   */
  actualizarTotalGeneral(): void {
    this.totalGeneral = this.listaCompra.reduce((sum, item) => sum + item.total, 0);
  }

  /**
   * Imprime todos los productos en un alert
   */
  imprimirTodos(): void {
    if (this.listaCompra. length === 0) {
      alert('No hay productos en la lista.');
      return;
    }

    const listaTexto = this.listaCompra.map(item =>
      `${item.nombre} x${item.cantidad} — ${item.precio. toFixed(2)}€ — ${item.total. toFixed(2)}€`
    );

    alert('Productos añadidos:\n' + listaTexto.join('\n'));
  }

  /**
   * Formatea un número a 2 decimales con símbolo de euro
   */
  formatearPrecio(precio: number): string {
    return precio.toFixed(2) + '€';
  }
}
