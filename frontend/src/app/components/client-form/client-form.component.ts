import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Client } from '../../models/client.model';
import { ClientService } from '../../services/client.service';

@Component({
  selector: 'app-client-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './client-form.component.html'
})
export class ClientFormComponent implements OnInit {
  client: Client = { nome_cliente: '' };
  id?: number;
  erro = '';

  constructor(
    private clientService: ClientService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const paramId = this.route.snapshot.paramMap.get('id');
    if (paramId) {
      this.id = Number(paramId);
      this.clientService.getById(this.id).subscribe({
        next: client => (this.client = client),
        error: e => (this.erro = e.error?.error ?? 'Erro ao carregar cliente')
      });
    }
  }

  save(): void {
    const request = this.id
      ? this.clientService.update(this.id, this.client)
      : this.clientService.create(this.client);

    request.subscribe({
      next: () => this.router.navigate(['/clientes']),
      error: e => (this.erro = e.error?.error ?? 'Erro ao salvar cliente')
    });
  }
}