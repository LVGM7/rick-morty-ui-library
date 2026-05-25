import {
  ChangeDetectionStrategy,
  Component,
  input,
  model,
  output
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { SelectOption } from '../models/select-option.interface';

@Component({
  selector: 'ui-select',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-select.component.html'
})
export class UiSelectComponent {
  readonly options = input<SelectOption[]>([]);

  readonly label = input.required<string>();

  readonly placeholder = input('Select option');

  readonly loading = input(false);

  readonly disabled = input(false);

  readonly value = model<string | null>(null);

  readonly selectionChange = output<SelectOption>();

  onSelect(event: Event): void {
    const target = event.target as HTMLSelectElement;

    const selectedValue = target.value;

    this.value.set(selectedValue);

    const option = this.options().find(
      currentOption => currentOption.value === selectedValue
    );

    if (option) {
      this.selectionChange.emit(option);
    }
  }
}