import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../services/producto.service';

@Component({
  selector: 'app-producto-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './producto-list.component.html',
  styleUrl: './producto-list.component.css'
})
export class ProductoListComponent implements OnInit {

  products: any[] = [];
  searchText = '';
  showForm = false;

  newProduct = {
    nombre: '',
    categoria: '',
    stock: 0,
    precio: 0
  };

  constructor(private productoService: ProductoService) {}

  ngOnInit() {
    this.cargarProductos();
  }

  cargarProductos() {
    this.productoService.listar().subscribe(data => {
      this.products = data;
    });
  }

  toggleForm() {
    this.showForm = !this.showForm;
  }

  guardar() {
    this.productoService.crear(this.newProduct).subscribe(() => {
      this.cargarProductos();
      this.newProduct = { nombre: '', categoria: '', stock: 0, precio: 0 };
      this.showForm = false;
    });
  }

  eliminar(p: any) {
    this.productoService.eliminar(p.id).subscribe(() => {
      this.cargarProductos();
    });
  }

  get filtrados() {
    return this.products.filter(p =>
      p.nombre.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }
}