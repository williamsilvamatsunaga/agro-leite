'use client';

import { DetalhesAnimalModal } from '@/components/modals/DetalhesAnimalModal';
import { ConfirmarExclusaoModal } from '@/components/modals/ConfirmarExclusaoModal';
import { FormAnimalModal } from '@/components/forms/FormAnimalModal';
import { useState } from 'react';
import { Plus, Search, Pencil, Trash2, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import animaisMock from '@/db/seed/animais.json';
import { Animal, StatusAnimal } from '@/types/animal';

export default function AnimaisPage() {
  // Carrega os dados iniciais do JSON criado temporáriamente
  const [animais, setAnimais] = useState<Animal[]>(animaisMock as Animal[]);
  const [busca, setBusca] = useState('');
  const [paginaAtual, setPaginaAtual] = useState(1);
  const [modalAberto, setModalAberto] = useState(false);
  const [animalEditando, setAnimalEditando] = useState<Animal | null>(null);
  const [animalVisualizando, setAnimalVisualizando] = useState<Animal | null>(null);
  const [animalExcluindo, setAnimalExcluindo] = useState<Animal | null>(null);

  const itensPorPagina = 7;

  // Filtro de busca em tempo real (brinco, nome, categoria ou código)
  const animaisFiltrados = animais.filter((animal) => {
    const termo = busca.toLowerCase();
    return (
      animal.brinco.toLowerCase().includes(termo) ||
      animal.codigo.toLowerCase().includes(termo) ||
      animal.categoria.toLowerCase().includes(termo) ||
      (animal.nome && animal.nome.toLowerCase().includes(termo))
    );
  });

  // Cálculo da paginação
  const totalPaginas = Math.max(1, Math.ceil(animaisFiltrados.length / itensPorPagina));
  const indiceInicial = (paginaAtual - 1) * itensPorPagina;
  const animaisPaginados = animaisFiltrados.slice(
    indiceInicial,
    indiceInicial + itensPorPagina
  );

  // Formatação data
  const formatarData = (dataISO: string) => {
    const [ano, mes, dia] = dataISO.split('-');
    return `${dia}/${mes}/${ano}`;
  };

  // Cores visuais para a badge de status
  const getStatusBadge = (status: StatusAnimal) => {
    const estilos: Record<StatusAnimal, string> = {
      Lactação: 'bg-emerald-100 text-emerald-800', 
      Lactente: 'bg-sky-100 text-sky-800',       
      Desmama: 'bg-amber-100 text-amber-800',     
      Seca: 'bg-purple-100 text-purple-800',      
      Ativo: 'bg-teal-100 text-teal-800',        
      Inativo: 'bg-rose-100 text-rose-800',       
    };

    return (
      <span
        className={`px-2.5 py-1 rounded-full text-xs font-semibold ${estilos[status]}`}
      >
        {status}
      </span>
    );
  };

  // Abre o modal vazio para inclusão
  const handleNovoAnimal = () => {
    setAnimalEditando(null);
    setModalAberto(true);
  };

  // Abre o modal preenchido para edição
  const handleEditarAnimal = (animal: Animal) => {
    setAnimalEditando(animal);
    setModalAberto(true);
  };

  // Salva novo animal ou atualiza existente na lista
  const handleSalvarAnimal = (
    dados: Omit<Animal, 'id' | 'codigo' | 'dataCadastro'>,
    idEdicao?: string
  ) => {
    if (idEdicao) {
      setAnimais((prev) =>
        prev.map((item) => (item.id === idEdicao ? { ...item, ...dados } : item))
      );
    } else {
      const proximoNumero = animais.length + 1;
      const hoje = new Date();
      const dataAtualISO = `${hoje.getFullYear()}-${String(
        hoje.getMonth() + 1
      ).padStart(2, '0')}-${String(hoje.getDate()).padStart(2, '0')}`;

      const novoAnimal: Animal = {
        ...dados,
        id: String(Date.now()),
        codigo: String(proximoNumero).padStart(3, '0'),
        dataCadastro: dataAtualISO,
      };
      setAnimais((prev) => [...prev, novoAnimal]);
    }
  };

  // Simulação de exclusão na lista no navegador
  const handleConfirmarExclusao = () => {
    if (!animalExcluindo) return;
    setAnimais((prev) => prev.filter((item) => item.id !== animalExcluindo.id));
    setAnimalExcluindo(null);
  };

  return (
    <div className="space-y-6">
       {/* Cabeçalho da Página */}
      <div className="-mx-6 -mt-6 bg-white py-3 px-6 shadow-sm text-center">
        <h1 className="text-2xl font-bold text-slate-800">Animais</h1>
      </div>
      
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          gap: '16px'
        }}
      >
        {/* Barra de Pesquisa e botão de adiconar*/}
        <div className="flex-1 min-w-0 max-w-md">
          <div className="relative w-full">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <Input
              type="text"
              placeholder="Buscar por código, brinco, nome ou categoria..."
              value={busca}
              onChange={(e) => {
                setBusca(e.target.value);
                setPaginaAtual(1);
              }}
              className="w-full pl-10 bg-white dark:bg-white"
            />
          </div>
        </div>

        <Button
          onClick={handleNovoAnimal}
          className="shrink-0 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold gap-2"
        >
          <Plus size={18} />
          ANIMAL
        </Button>
      </div>


        {/*Tabela de Listagem*/}
      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead className="w-20 font-semibold text-slate-700">Código</TableHead>
              <TableHead className="font-semibold text-slate-700">Brinco</TableHead>
              <TableHead className="font-semibold text-slate-700">Nome</TableHead>
              <TableHead className="font-semibold text-slate-700">Data Nasc.</TableHead>
              <TableHead className="font-semibold text-slate-700">Categoria</TableHead>
              <TableHead className="font-semibold text-slate-700">Status</TableHead>
              <TableHead className="text-right font-semibold text-slate-700">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {animaisPaginados.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-slate-500">
                  Nenhum animal encontrado.
                </TableCell>
              </TableRow>
            ) : (
              animaisPaginados.map((animal) => (
                <TableRow key={animal.id} className="hover:bg-slate-50/80">
                  <TableCell className="font-medium text-slate-700">
                    {animal.codigo}
                  </TableCell>
                  <TableCell className="font-semibold text-slate-900">
                    {animal.brinco}
                  </TableCell>
                  <TableCell className="text-slate-600">
                    {animal.nome || '-'}
                  </TableCell>
                  <TableCell className="text-slate-600">
                    {formatarData(animal.dataNascimento)}
                  </TableCell>
                  <TableCell className="text-slate-600">{animal.categoria}</TableCell>
                  <TableCell>{getStatusBadge(animal.status)}</TableCell>
                  <TableCell>{getStatusBadge(animal.status)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      {/* Ação: avisualizar */}
                      <Button
                        variant="ghost"
                        size="icon"
                        title="Visualizar detalhes"
                        onClick={() => setAnimalVisualizando(animal)}
                        className="h-8 w-8 text-slate-600 hover:text-emerald-600"
                      >
                        <Eye size={16} />
                      </Button>

                      {/* Ação: Editar registro */}
                      <Button
                        variant="ghost"
                        size="icon"
                        title="Editar animal"
                        onClick={() => handleEditarAnimal(animal)}
                        className="h-8 w-8 text-slate-600 hover:text-blue-600"
                      >
                        <Pencil size={16} />
                      </Button>

                      {/* Ação: Excluir registro */}
                      <Button
                        variant="ghost"
                        size="icon"
                        title="Excluir animal"
                        onClick={() => setAnimalExcluindo(animal)}
                        className="h-8 w-8 text-slate-600 hover:text-red-600"
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        {/*Rodapé com Paginação*/}
        <div className="flex items-center justify-between px-4 py-3 border-t border-slate-200 bg-slate-50 text-sm text-slate-600">
          <span>
            Mostrando {animaisPaginados.length} de {animaisFiltrados.length} registros
          </span>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={paginaAtual === 1}
              onClick={() => setPaginaAtual((p) => p - 1)}
            >
              Anterior
            </Button>
            <span className="font-medium">
              Página {paginaAtual} de {totalPaginas}
            </span>
            <Button
              variant="outline"
              size="sm"
              disabled={paginaAtual === totalPaginas}
              onClick={() => setPaginaAtual((p) => p + 1)}
            >
              Próxima
            </Button>
          </div>
        </div>
      </div>
      {/* Modal de Cadastro e Edição */}
      <FormAnimalModal
        aberto={modalAberto}
        onFechar={() => setModalAberto(false)}
        onSalvar={handleSalvarAnimal}
        animalParaEditar={animalEditando}
      />

      {/* Modal de Visualização de Detalhes */}
      <DetalhesAnimalModal
        aberto={Boolean(animalVisualizando)}
        onFechar={() => setAnimalVisualizando(null)}
        animal={animalVisualizando}
      />

      {/* Modal de Confirmação de Exclusão */}
      <ConfirmarExclusaoModal
        aberto={Boolean(animalExcluindo)}
        onFechar={() => setAnimalExcluindo(null)}
        onConfirmar={handleConfirmarExclusao}
        titulo="Excluir Animal"
        descricao={`Deseja realmente excluir o animal ${animalExcluindo?.brinco}${
          animalExcluindo?.nome ? ` (${animalExcluindo.nome})` : ''
        }? Esta ação não poderá ser desfeita.`}
      />
    </div>
  );
}