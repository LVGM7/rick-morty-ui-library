import { HttpClient } from '@angular/common/http';

import {
  Injectable,
  inject,
  signal
} from '@angular/core';

import {
  catchError,
  finalize,
  of
} from 'rxjs';

export type ResourceType =
  | 'character'
  | 'episode'
  | 'location';

interface ApiResponse {
  info: {
    pages: number;
  };

  results: Record<string, unknown>[];
}

@Injectable({
  providedIn: 'root'
})
export class ResourceService {
  private readonly http =
    inject(HttpClient);

  readonly resource =
    signal<ResourceType>(
      'character'
    );

  readonly statusFilter =
    signal<string | null>(null);

  readonly rows =
    signal<
      Record<string, unknown>[]
    >([]);

  readonly loading =
    signal(false);

  readonly error =
    signal<string | null>(null);

  readonly currentPage =
    signal(1);

  readonly totalPages =
    signal(1);

  loadResources(): void {
    this.loading.set(true);

    this.error.set(null);

    let url =
      `https://rickandmortyapi.com/api/${this.resource()}?page=${this.currentPage()}`;

    if (this.statusFilter()) {
      url += `&status=${this.statusFilter()}`;
    }

    this.http
      .get<ApiResponse>(url)
      .pipe(
        catchError(() => {
          this.error.set(
            'Error loading resources'
          );

          return of({
            info: {
              pages: 1
            },
            results: []
          });
        }),

        finalize(() => {
          this.loading.set(false);
        })
      )
      .subscribe(response => {
        this.rows.set(
          response.results
        );

        this.totalPages.set(
          response.info.pages
        );
      });
  }

  changeResource(
    resource: ResourceType
  ): void {
    this.resource.set(resource);

    this.statusFilter.set(null);

    this.currentPage.set(1);

    this.loadResources();
  }

  changeStatus(
    status: string | null
  ): void {
    this.statusFilter.set(
      status
    );

    this.currentPage.set(1);

    this.loadResources();
  }

  changePage(page: number): void {
    this.currentPage.set(page);

    this.loadResources();
  }
}
