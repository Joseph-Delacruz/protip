import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-supplier-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './supplier-list.component.html',
  styleUrl: './supplier-list.component.css'
})
export class SupplierListComponent {

  searchText: string = '';

  suppliers = [
    {
      firstName: 'Carlos',
      lastName: 'Ramírez',
      phone: '987654321',
      email: 'carlos@gmail.com',
      product: 'Laptop HP',
      price: 2200
    },
    {
      firstName: 'Lucía',
      lastName: 'Fernández',
      phone: '999888777',
      email: 'lucia@gmail.com',
      product: 'Monitor Samsung',
      price: 850
    },
    {
      firstName: 'Pedro',
      lastName: 'Sánchez',
      phone: '955111222',
      email: 'pedro@gmail.com',
      product: 'Mouse Logitech',
      price: 80
    }
  ];

}