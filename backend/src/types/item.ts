export interface ItemVenda {
  id: number;
  nome_item: string;
  cod_cliente: number | null;
  nome_cliente?: string;
}

export interface CreateItemDTO {
  nome_item: string;
  cod_cliente?: number | null;
}

export interface ItemFilters {
  nome_item?: string;
}