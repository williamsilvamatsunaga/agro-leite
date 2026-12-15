export type CategoriaAnimal =
  | 'Bezerro'
  | 'Bezerra'
  | 'Garrote'
  | 'Novilha'
  | 'Vaca'
  | 'Touro';

export type StatusAnimal =
  | 'Lactação'
  | 'Lactente'
  | 'Desmama'
  | 'Seca'
  | 'Ativo'
  | 'Inativo';

export interface Animal {
  id: string;
  codigo: string;          
  brinco: string;          
  nome?: string;         
  dataNascimento: string;  
  categoria: CategoriaAnimal; 
  peso: number;            
  status: StatusAnimal;   
  propriedade: string;      
  dataCadastro: string;
}