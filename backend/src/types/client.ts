export interface Client {
  codigo_cliente: number;
  nome_cliente: string;
}

export interface ClientFilters {
  nome_cliente?: string;
}

export interface CreateClientDTO {
  nome_cliente: string;
}