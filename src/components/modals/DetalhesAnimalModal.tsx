'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Animal } from '@/types/animal';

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

  // Converte YYYY-MM-DD para DD/MM/AAAA
  const formatarData = (dataISO?: string) => {
    if (!dataISO) return 'Não informada';
    const [ano, mes, dia] = dataISO.split('-');
    return `${dia}/${mes}/${ano}`;
  };

  // Calcula a idade exata em anos e meses a partir da data de nascimento
  const calcularIdade = (dataNascimentoISO: string) => {
    const [anoNasc, mesNasc, diaNasc] = dataNascimentoISO.split('-').map(Number);
    const hoje = new Date();

    let anos = hoje.getFullYear() - anoNasc;
    let meses = hoje.getMonth() + 1 - mesNasc;

    if (hoje.getDate() < diaNasc) {
      meses--;
    }

    if (meses < 0) {
      anos--;
      meses += 12;
    }

    if (anos <= 0 && meses <= 0) return 'Recém-nascido (menos de 1 mês)';

    const textoAnos = anos > 0 ? `${anos} ${anos === 1 ? 'ano' : 'anos'}` : '';
    const textoMeses =
      meses > 0 ? `${meses} ${meses === 1 ? 'mês' : 'meses'}` : '';

    if (textoAnos && textoMeses) return `${textoAnos} e ${textoMeses}`;
    return textoAnos || textoMeses;
  };

  return (
    <Dialog open={aberto} onOpenChange={(open) => !open && onFechar()}>
      <DialogContent className="sm:max-w-[440px] p-0 overflow-hidden">
        {/* Cabeçalho */}
        <DialogHeader className="bg-emerald-200 px-6 py-4 border-b border-emerald-300">
          <DialogTitle className="text-center text-lg font-semibold text-black">
            Informações do Animal
          </DialogTitle>
        </DialogHeader>

        {/* Corpo do Modal */}
        <div className="px-6 py-4 space-y-3.5 text-base text-slate-800">
          

          <p>
            <strong className="font-bold text-slate-950">Código:</strong>{' '}
            {animal.codigo}
          </p>

          <p>
            <strong className="font-bold text-slate-950">Identificação:</strong>{' '}
            {animal.brinco}
          </p>

          <p>
            <strong className="font-bold text-slate-950">
              Data de nascimento:
            </strong>{' '}
            {formatarData(animal.dataNascimento)}
          </p>

          <p>
            <strong className="font-bold text-slate-950">Idade:</strong>{' '}
            {calcularIdade(animal.dataNascimento)}
          </p>

          <p>
            <strong className="font-bold text-slate-950">Peso atual:</strong>{' '}
            {animal.peso} kg
          </p>

          <p>
            <strong className="font-bold text-slate-950">Categoria:</strong>{' '}
            {animal.categoria}
          </p>

          <p>
            <strong className="font-bold text-slate-950">
              Data do cadastro:
            </strong>{' '}
            {formatarData(animal.dataCadastro)}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}