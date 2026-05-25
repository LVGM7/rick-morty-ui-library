import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output
} from '@angular/core';

@Component({
  selector: 'ui-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-card.component.html'
})
export class UiCardComponent {
  readonly title = input.required<string>();

  readonly subtitle = input<string | null>(null);

  readonly elevation = input<'flat' | 'raised' | 'outlined'>('raised');

  readonly headerClicked = output<void>();

  readonly classes = computed(() => {
    const base =  'w-full rounded-2xl border border-slate-800 bg-slate-900 p-6 text-white';

    const variants = {
      flat: 'border border-slate-800',
      raised: 'shadow-2xl shadow-lime-500/20',
      outlined: 'border-2 border-lime-400'
    };

    return `${base} ${variants[this.elevation()]}`;
  });

  onHeaderClick(): void {
    this.headerClicked.emit();
  }
}