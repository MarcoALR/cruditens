import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Item } from '../../models/item.model';
import { ItemService } from '../../services/item.service';

@Component({
  selector: 'app-item-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './item-list.component.html'
})
export class ItemListComponent implements OnInit {
  itens: Item[] = [];
  busca = '';

  constructor(private itemService: ItemService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.itemService.list(this.busca).subscribe(itens => (this.itens = itens));
  }

  remove(id: number): void {
    if (!confirm('Excluir este item?')) return;
    this.itemService.delete(id).subscribe(() => this.load());
  }
}