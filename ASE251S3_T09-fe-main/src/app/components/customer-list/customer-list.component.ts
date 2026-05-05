import { Component, OnInit } from '@angular/core';
import { CustomerService } from '../../services/customer.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-customer-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './customer-list.component.html'
})
export class CustomerListComponent implements OnInit {

  customers: any[] = [];
  searchText = '';

  newCustomer = {
    nombre: '',
    correo: '',
    dni: '',
    telefono: ''
  };

  constructor(private service: CustomerService) {}

  ngOnInit() {
    this.service.listar().subscribe(data => this.customers = data);
  }

  guardar() {
    this.service.crear(this.newCustomer).subscribe(() => {
      this.service.listar().subscribe(data => this.customers = data);
    });
  }

  get filtrados() {
    return this.customers.filter(c =>
      c.nombre.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }
}