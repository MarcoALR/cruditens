import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Client } from '../../models/client.model';
import { ClientService } from '../../services/client.service';

@Component({
  selector: 'app-client-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './client-list.component.html'
})
export class ClientListComponent implements OnInit {
  clients: Client[] = [];
  busca = '';

  constructor(private clientService: ClientService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.clientService.list(this.busca).subscribe(clients => (this.clients = clients));
  }

  remove(id: number): void {
    if (!confirm('Excluir este cliente?')) return;
    this.clientService.delete(id).subscribe({
      next: () => this.load(),
      error: e => alert(e.error?.error ?? 'Não foi possível excluir o cliente')
    });
  }
}