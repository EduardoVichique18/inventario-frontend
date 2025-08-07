import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard-home',
  templateUrl: './dashboard-home.component.html',
  styleUrls: ['./dashboard-home.component.scss'],
  standalone: false
})
export class DashboardHomeComponent {
  cards = [
    { title: 'Clientes', value: 16, icon: 'bi bi-person-badge', bgClass: 'bg-info' },
    { title: 'Proveedores', value: 10, icon: 'bi bi-truck', bgClass: 'bg-warning' },
    { title: 'Productos', value: 185, icon: 'bi bi-box-seam', bgClass: 'bg-primary' },
    { title: 'Facturas', value: 1, icon: 'bi bi-receipt', bgClass: 'bg-secondary' },
    { title: 'Existencia total', value: 148, icon: 'bi bi-archive', bgClass: 'bg-dark' },
    { title: 'Existencia vendida', value: 33, icon: 'bi bi-bag-check', bgClass: 'bg-danger' },
    { title: 'Existencia actual', value: 115, icon: 'bi bi-clipboard-data', bgClass: 'bg-success' },
    { title: 'Importe vendido', value: '$413', icon: 'bi bi-currency-dollar', bgClass: 'bg-info' },
    { title: 'Importe pagado', value: '$413', icon: 'bi bi-cash-coin', bgClass: 'bg-success' },
    { title: 'Importe restante', value: '$0', icon: 'bi bi-exclamation-circle', bgClass: 'bg-danger' },
    { title: 'Beneficio bruto', value: '$89', icon: 'bi bi-graph-up', bgClass: 'bg-warning' },
    { title: 'Beneficio neto', value: '$89', icon: 'bi bi-graph-up-arrow', bgClass: 'bg-primary' },
  ];
}
