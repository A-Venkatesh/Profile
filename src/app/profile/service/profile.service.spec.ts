import { TestBed } from '@angular/core/testing';

import { neha } from '../data/profile.neha';
import { venkatesh } from '../data/profile.venkatesh';
import { ProfileService } from './profile.service';

describe('ProfileService', () => {
  let service: ProfileService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProfileService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('returns the matching profile for supported keys', () => {
    expect(service.getProfile('neha')).toBe(neha);
    expect(service.getProfile('venkatesh')).toBe(venkatesh);
  });

  it('falls back to Neha for unrecognized keys', () => {
    expect(service.getProfile('unknown')).toBe(neha);
    expect(service.getProfile('')).toBe(neha);
    expect(service.getProfile('toString')).toBe(neha);
  });
});
