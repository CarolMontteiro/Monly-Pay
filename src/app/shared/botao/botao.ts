import { computed, Directive, input } from '@angular/core';

export type VarianteBotao = 'padrao' | 'perigo' | 'sucesso';

const BASE =
  "relative inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl border-2 border-botao-borda bg-botao " +
  "text-texto text-[15px] font-semibold uppercase cursor-pointer transform-3d transition duration-150 ease-out " +
  "not-disabled:hover:translate-y-1 " +
  "before:absolute before:inset-0 before:rounded-[inherit] before:bg-botao-sombra before:content-[''] " +
  "before:[transform:translate3d(0,0.75em,-1em)] before:transition before:duration-150 " +
  "not-disabled:hover:before:[transform:translate3d(0,0.5em,-1em)] " +
  "disabled:opacity-60 disabled:cursor-not-allowed";

const VARIANTES: Record<VarianteBotao, string> = {
  padrao: 'not-disabled:hover:bg-botao-hover not-disabled:hover:text-white',
  perigo:
    'not-disabled:hover:bg-cancelar-suave not-disabled:hover:border-cancelar-borda not-disabled:hover:before:bg-cancelar-sombra',
  sucesso:
    'not-disabled:hover:bg-concluir-suave not-disabled:hover:border-concluir-borda not-disabled:hover:before:bg-concluir-sombra',
};

@Directive({
  selector: 'button[appBotao], a[appBotao]',
  host: { '[class]': 'classes()' },
})
export class Botao {
  variante = input<VarianteBotao>('padrao');

  classes = computed(() => `${BASE} ${VARIANTES[this.variante()]}`);
}
