'use client';

import { AlertTriangle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

interface ConfirmarExclusaoModalProps {
  aberto: boolean;
  onFechar: () => void;
  onConfirmar: () => void;
  titulo?: string;
  descricao?: string;
}

export function ConfirmarExclusaoModal({
  aberto,
  onFechar,
  onConfirmar,
  titulo = 'Confirmar Exclusão',
  descricao = 'Tem certeza que deseja excluir este registro? Essa ação não poderá ser desfeita.',
}: ConfirmarExclusaoModalProps) {
  return (
    <Dialog open={aberto} onOpenChange={(open) => !open && onFechar()}>
      <DialogContent className="sm:max-w-[420px]">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
              <AlertTriangle size={20} />
            </div>
            <DialogTitle className="text-lg font-bold text-slate-800">
              {titulo}
            </DialogTitle>
          </div>
          <DialogDescription className="pt-2 text-sm text-slate-600">
            {descricao}
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="pt-4 gap-2">
          <Button type="button" variant="outline" onClick={onFechar}>
            Cancelar
          </Button>
          <Button
            type="button"
            onClick={() => {
              onConfirmar();
              onFechar();
            }}
            className="bg-red-600 hover:bg-red-700 text-white"
          >
            Excluir
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}