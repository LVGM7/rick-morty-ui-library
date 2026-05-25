import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  OnInit,
  inject,
  signal
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  SelectOption,
  TableAction,
  TableColumn,
  UiButtonComponent,
  UiCardComponent,
  UiSelectComponent,
  UiTableComponent
} from 'ui-lib';

import {
  ResourceService,
  ResourceType
} from '../../services/resource-state.service';

@Component({
  selector: 'app-explorer',
  standalone: true,

  imports: [
    CommonModule,
    UiButtonComponent,
    UiCardComponent,
    UiSelectComponent,
    UiTableComponent
  ],

  templateUrl:
    './explorer.component.html',

  changeDetection:
    ChangeDetectionStrategy.OnPush
})
export class ExplorerComponent
  implements OnInit
{
  readonly state =
    inject(ResourceService);

  readonly selectedRow =
    signal<
      Record<
        string,
        unknown
      > | null
    >(null);

  readonly isModalOpen =
    signal(false);

  readonly resourceOptions:
    SelectOption[] = [
    {
      label: 'Characters',
      value: 'character'
    },

    {
      label: 'Episodes',
      value: 'episode'
    },

    {
      label: 'Locations',
      value: 'location'
    }
  ];

  readonly filterOptions:
    SelectOption[] = [
    {
      label: 'Alive',
      value: 'alive'
    },

    {
      label: 'Dead',
      value: 'dead'
    },

    {
      label: 'Unknown',
      value: 'unknown'
    }
  ];

  readonly columns: Record<
    ResourceType,
    TableColumn[]
  > = {
    character: [
      {
        key: 'name',
        header: 'Name'
      },

      {
        key: 'status',
        header: 'Status'
      },

      {
        key: 'species',
        header: 'Species'
      }
    ],

    episode: [
      {
        key: 'name',
        header: 'Name'
      },

      {
        key: 'episode',
        header: 'Episode'
      }
    ],

    location: [
      {
        key: 'name',
        header: 'Name'
      },

      {
        key: 'type',
        header: 'Type'
      }
    ]
  };

  ngOnInit(): void {
    this.state.loadResources();
  }

  onResourceChange(
    option: SelectOption
  ): void {
    this.state.changeResource(
      option.value as ResourceType
    );
  }

  onFilterChange(
    option: SelectOption
  ): void {
    this.state.changeStatus(
      option.value
    );
  }

  changePage(
    page: number
  ): void {
    this.state.changePage(page);
  }

  handleAction(
    event: TableAction<
      Record<string, unknown>
    >
  ): void {
    if (
      event.action === 'view'
    ) {
      this.selectedRow.set(
        event.row
      );

      this.isModalOpen.set(
        true
      );
    }

    if (
      event.action === 'delete'
    ) {
      const confirmed =
        window.confirm(
          'Delete this item?'
        );

      if (confirmed) {
        console.log(
          event.row
        );
      }
    }
  }

  closeModal(): void {
    this.isModalOpen.set(
      false
    );
  }

  @HostListener(
    'document:keydown.escape'
  )
  onEscape(): void {
    this.closeModal();
  }

  formatCell(
    value: unknown
  ): string {
    if (value == null) {
      return '-';
    }

    return String(value);
  }

  isObjectWithName(
    value: unknown
  ): value is {
    name: string;
  } {
    return (
      typeof value ===
        'object' &&
      value !== null &&
      'name' in value
    );
  }
}
