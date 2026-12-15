'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Animal, StatusAnimal } from '@/types/animal';

interface DetalhesAnimalModalProps {
  aberto: boolean;
  onFechar: () => void;
  animal: Animal | null;
}

export function DetalhesAnimalModal({
  aberto,
  onFechar,
  animal,
}: DetalhesAnimalModalProps) {
  if (!animal) return null;

  const formatarData = (dataISO: string) => {
    const [ano, mes, dia] = dataISO.split('-');
    return `${dia}/${mes}/${ano}`;
  };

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

  return (
    <Dialog open={aberto} onOpenChange={(open) => !open && onFechar()}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-slate-800 border-b pb-3">
            Detalhes do Animal — #{animal.codigo}
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-y-4 gap-x-6 py-3 text-sm">
          <div>
            <span className="block text-xs font-medium text-slate-500 uppercase">
              Brinco
            </span>
            <span className="font-semibold text-slate-900 text-base">
              {animal.brinco}
            </span>
          </div>

          <div>
            <span className="block text-xs font-medium text-slate-500 uppercase">
              Nome
            </span>
            <span className="font-medium text-slate-800 text-base">
              {animal.nome || 'Não informado'}
            </span>
          </div>

          <div>
            <span className="block text-xs font-medium text-slate-500 uppercase">
              Categoria
            </span>
            <span className="font-medium text-slate-800">
              {animal.categoria}
            </span>
          </div>

          <div>
            <span className="block text-xs font-medium text-slate-500 uppercase">
              Status
            </span>
            <div className="mt-1">{getStatusBadge(animal.status)}</div>
          </div>

          <div>
            <span className="block text-xs font-medium text-slate-500 uppercase">
              Data de Nascimento
            </span>
            <span className="font-medium text-slate-800">
              {formatarData(animal.dataNascimento)}
            </span>
          </div>

          <div>
            <span className="block text-xs font-medium text-slate-500 uppercase">
              Peso Atual
            </span>
            <span className="font-medium text-slate-800">{animal.peso} kg</span>
          </div>

          <div className="col-span-2">
            <span className="block text-xs font-medium text-slate-500 uppercase">
              Propriedade Vinculada
            </span>
            <span className="font-medium text-slate-800">
              {animal.propriedade}
            </span>
          </div>
        </div>

        <DialogFooter className="border-t pt-3">
          <Button
            type="button"
            onClick={onFechar}
            className="bg-emerald-600 hover:bg-emerald-700 text-white"
          >
            Fechar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}