import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';

import { ResourceStateService } from './resource-state.service';

describe('ResourceStateService', () => {
  let service: ResourceStateService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient()],
    });

    service = TestBed.inject(ResourceStateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
