export interface User {
  id: number;
  name: string;
  email: string;
  age: number;
  status: boolean;
  created_at: Date;
}
export interface itens_venda {
  id: number;
  nome_item: string;
  cod_cliente: string;
}
export interface clientes {
  codigo_cliente: number;
  nome_cliente: string;
}

export interface UserFilters {
  name?: string;
  status?: boolean;
}

export interface CreateUserDTO{
    name: string;
    email: string;
    age?: number;
    status?: boolean;

}