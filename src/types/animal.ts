export type CategoriaAnimal =
  | 'Vaca em Lactação'
  | 'Vaca Seca'
  | 'Novilha'
  | 'Bezerra'
  | 'Touro';

export type StatusAnimal =
  | 'Saudável'
  | 'Prenhe'
  | 'Em Tratamento'
  | 'Seca';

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
}