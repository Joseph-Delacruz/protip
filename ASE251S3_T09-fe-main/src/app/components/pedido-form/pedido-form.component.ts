import { Component, OnInit } from '@angular/core';
import { PedidoService } from '../../services/pedido.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pedido-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pedido-form.component.html'
})
export class PedidoFormComponent implements OnInit {

  pedidos: any[] = [];

  pedido = {
    cliente: '',
    producto: '',
    cantidad: 0,
    precioUnitario: 0,
    fecha: ''
  };

  constructor(private service: PedidoService) {}

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.service.listar().subscribe(data => this.pedidos = data);
  }

  guardarPedido() {
    this.service.crear(this.pedido).subscribe(() => {
      this.cargar();
    });
  }
}