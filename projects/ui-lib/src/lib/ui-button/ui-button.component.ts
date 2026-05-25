import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output
} from '@angular/core';

@Component({
  selector: 'ui-button',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-button.component.html'
})
export class UiButtonComponent {
  readonly label = input.required<string>();

  readonly variant = input<'primary' | 'secondary' | 'danger'>('primary');

  readonly size = input<'sm' | 'md' | 'lg'>('md');

  readonly disabled = input(false);

  readonly loading = input(false);

  readonly clicked = output<void>();

  readonly classes = computed(() => {
    const base =
      'rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2';

    const variants = {
      primary:
        'bg-lime-400 text-slate-900 hover:bg-lime-300 focus:ring-2 focus:ring-lime-500',

      secondary:
        'bg-slate-700 text-white hover:bg-slate-600 focus:ring-2 focus:ring-slate-500',

      danger:
        'bg-red-500 text-white hover:bg-red-400 focus:ring-2 focus:ring-red-500'
    };

    const sizes = {
      sm: 'px-3 py-2 text-sm',
      md: 'px-4 py-2 text-base',
      lg: 'px-6 py-3 text-lg'
    };

    const disabledClasses =
      this.disabled() || this.loading()
        ? 'cursor-not-allowed opacity-50'
        : 'cursor-pointer';

    return `${base} ${variants[this.variant()]} ${sizes[this.size()]} ${disabledClasses}`;
  });

  handleClick(): void {
    if (this.disabled() || this.loading()) {
      return;
    }

    this.clicked.emit();
  }
}