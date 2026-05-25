import {
  ChangeDetectionStrategy,
  Component,
  input,
  output
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { TableAction } from '../models/table-action.interface';
import { TableColumn } from '../models/table-column.interface';

@Component({
  selector: 'ui-table',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-table.component.html'
})
export class UiTableComponent<T extends Record<string, unknown>> {
  readonly columns = input<TableColumn[]>([]);

  readonly rows = input<T[]>([]);

  readonly loading = input(false);

  readonly emptyMessage = input('No data found');

  readonly errorMessage = input<string | null>(null);

  readonly actionTriggered = output<TableAction<T>>();

  readonly skeletonRows = Array.from({ length: 5 });

  triggerAction(action: 'view' | 'delete', row: T): void {
    this.actionTriggered.emit({
      action,
      row
    });
  }
}