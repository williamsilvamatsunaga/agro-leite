'use client';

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
      Saudável: 'bg-emerald-100 text-emerald-800',
      Prenhe: 'bg-blue-100 text-blue-800',
      'Em Tratamento': 'bg-amber-100 text-amber-800',
      Seca: 'bg-slate-200 text-slate-700',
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
    dados: Omit<Animal, 'id' | 'codigo'>,
    idEdicao?: string
  ) => {
    if (idEdicao) {
      setAnimais((prev) =>
        prev.map((item) => (item.id === idEdicao ? { ...item, ...dados } : item))
      );
    } else {
      const proximoNumero = animais.length + 1;
      const novoAnimal: Animal = {
        ...dados,
        id: String(Date.now()),
        codigo: String(proximoNumero).padStart(3, '0'),
      };
      setAnimais((prev) => [...prev, novoAnimal]);
    }
  };

  // Simulação de exclusão na lista no navegador
  const handleExcluir = (id: string) => {
    if (confirm('Deseja realmente excluir este animal?')) {
      setAnimais((prev) => prev.filter((item) => item.id !== id));
    }
  };

  return (
    <div className="space-y-6">
       {/* Cabeçalho da Página + Botão + ANIMAL */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Animais</h1>
          <p className="text-sm text-slate-500">
            Gerenciamento e consulta do rebanho cadastrado
          </p>
        </div>

        <Button
          onClick={handleNovoAnimal}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold gap-2"
        >
          <Plus size={18} />
          ANIMAL
        </Button>
      </div>

      {/* Barra de Pesquisa */}
      <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
        <div className="relative max-w-md">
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
              setPaginaAtual(1); // Volta para a página 1 ao filtrar
            }}
            className="pl-10"
          />
        </div>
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
                      {/* 1. BOTÃO VISUALIZAR (Substitua o antigo por este) */}
                      <Button
                        variant="ghost"
                        size="icon"
                        title="Visualizar detalhes"
                        onClick={() =>
                          alert(
                            `Brinco: ${animal.brinco}\nNome: ${animal.nome || '-'}\nPeso: ${animal.peso} kg\nPropriedade: ${animal.propriedade}`
                          )
                        }
                        className="h-8 w-8 text-slate-600 hover:text-emerald-600"
                      >
                        <Eye size={16} />
                      </Button>

                      {/* 2. BOTÃO EDITAR (Substitua o antigo por este) */}
                      <Button
                        variant="ghost"
                        size="icon"
                        title="Editar animal"
                        onClick={() => handleEditarAnimal(animal)}
                        className="h-8 w-8 text-slate-600 hover:text-blue-600"
                      >
                        <Pencil size={16} />
                      </Button>

                      {/* 3. BOTÃO EXCLUIR (Mantenha este que já está aí) */}
                      <Button
                        variant="ghost"
                        size="icon"
                        title="Excluir animal"
                        onClick={() => handleExcluir(animal.id)}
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
    </div>
  );
}