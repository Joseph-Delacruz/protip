import { Component, OnInit } from '@angular/core';
import { SupplierService } from '../../services/supplier.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-supplier-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './supplier-list.component.html'
})
export class SupplierListComponent implements OnInit {

  suppliers: any[] = [];

  newSupplier = {
    nombre: '',
    correo: '',
    telefono: '',
    producto: '',
    precio: 0
  };

  constructor(private service: SupplierService) {}

  ngOnInit() {
    this.service.listar().subscribe(data => this.suppliers = data);
  }

  guardar() {
    this.service.crear(this.newSupplier).subscribe(() => {
      this.service.listar().subscribe(data => this.suppliers = data);
    });
  }
}