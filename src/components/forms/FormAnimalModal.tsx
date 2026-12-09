'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Animal, CategoriaAnimal, StatusAnimal } from '@/types/animal';

interface FormAnimalModalProps {
  aberto: boolean;
  onFechar: () => void;
  onSalvar: (dados: Omit<Animal, 'id' | 'codigo'>, idEdicao?: string) => void;
  animalParaEditar?: Animal | null;
}

export function FormAnimalModal({
  aberto,
  onFechar,
  onSalvar,
  animalParaEditar,
}: FormAnimalModalProps) {
  const [brinco, setBrinco] = useState('');
  const [nome, setNome] = useState('');
  const [dataNascimento, setDataNascimento] = useState('');
  const [categoria, setCategoria] = useState<CategoriaAnimal>('Vaca em Lactação');
  const [peso, setPeso] = useState('');
  const [status, setStatus] = useState<StatusAnimal>('Saudável');
  const [propriedade, setPropriedade] = useState('Fazenda Santa Luzia');

  // Preenche os campos se for edição ou limpa se for novo cadastro
  useEffect(() => {
    if (animalParaEditar) {
      setBrinco(animalParaEditar.brinco);
      setNome(animalParaEditar.nome || '');
      setDataNascimento(animalParaEditar.dataNascimento);
      setCategoria(animalParaEditar.categoria);
      setPeso(String(animalParaEditar.peso));
      setStatus(animalParaEditar.status);
      setPropriedade(animalParaEditar.propriedade);
    } else {
      setBrinco('');
      setNome('');
      setDataNascimento('');
      setCategoria('Vaca em Lactação');
      setPeso('');
      setStatus('Saudável');
      setPropriedade('Fazenda Santa Luzia');
    }
  }, [animalParaEditar, aberto]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    onSalvar(
      {
        brinco,
        nome: nome.trim() || undefined,
        dataNascimento,
        categoria,
        peso: Number(peso),
        status,
        propriedade,
      },
      animalParaEditar?.id
    );

    onFechar();
  };

  return (
    <Dialog open={aberto} onOpenChange={(open) => !open && onFechar()}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-slate-800">
            {animalParaEditar ? 'Editar Animal' : 'Cadastrar Novo Animal'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 py-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">
                Brinco *
              </label>
              <Input
                placeholder="Ex: VACA-004"
                value={brinco}
                onChange={(e) => setBrinco(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">
                Nome (Opcional)
              </label>
              <Input
                placeholder="Ex: Pintada"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">
                Data de Nascimento *
              </label>
              <Input
                type="date"
                value={dataNascimento}
                onChange={(e) => setDataNascimento(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">
                Peso (kg) *
              </label>
              <Input
                type="number"
                step="0.1"
                min="1"
                placeholder="Ex: 450"
                value={peso}
                onChange={(e) => setPeso(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">
                Categoria *
              </label>
              <Select
                value={categoria}
                onValueChange={(val) => setCategoria(val as CategoriaAnimal)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Vaca em Lactação">Vaca em Lactação</SelectItem>
                  <SelectItem value="Vaca Seca">Vaca Seca</SelectItem>
                  <SelectItem value="Novilha">Novilha</SelectItem>
                  <SelectItem value="Bezerra">Bezerra</SelectItem>
                  <SelectItem value="Touro">Touro</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">
                Status *
              </label>
              <Select
                value={status}
                onValueChange={(val) => setStatus(val as StatusAnimal)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Saudável">Saudável</SelectItem>
                  <SelectItem value="Prenhe">Prenhe</SelectItem>
                  <SelectItem value="Em Tratamento">Em Tratamento</SelectItem>
                  <SelectItem value="Seca">Seca</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">
              Propriedade Vinculada *
            </label>
            <Select
              value={propriedade}
              onValueChange={(val) => setPropriedade(val)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecione a propriedade" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Fazenda Santa Luzia">Fazenda Santa Luzia</SelectItem>
                <SelectItem value="Sítio Boa Vista">Sítio Boa Vista</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <DialogFooter className="pt-4">
            <Button type="button" variant="outline" onClick={onFechar}>
              Cancelar
            </Button>
            <Button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              {animalParaEditar ? 'Salvar Alterações' : 'Cadastrar'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}