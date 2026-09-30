import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Item } from '../../models/item.model';
import { ItemService } from '../../services/item.service';
import { Client } from '../../models/client.model';
import { ClientService } from '../../services/client.service';

@Component({
  selector: 'app-item-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './item-form.component.html'
})
export class ItemFormComponent implements OnInit {
  item: Item = { nome_item: '', cod_cliente: null };
  clients: Client[] = [];
  id?: number;
  erro = '';

  constructor(
    private itemService: ItemService,
    private clientService: ClientService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.clientService.list().subscribe({
      next: clients => (this.clients = clients),
      error: e => (this.erro = e.error?.error ?? 'Erro ao carregar clientes')
    });

    const paramId = this.route.snapshot.paramMap.get('id');
    if (paramId) {
      this.id = Number(paramId);
      this.itemService.getById(this.id).subscribe(item => (this.item = item));
    }
  }

  save(): void {
    const request = this.id
      ? this.itemService.update(this.id, this.item)
      : this.itemService.create(this.item);

    request.subscribe({
      next: () => this.router.navigate(['/itens']),
      error: e => (this.erro = e.error?.error ?? 'Erro ao salvar')
    });
  }
}