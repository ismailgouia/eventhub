import { TestBed } from '@angular/core/testing';
import { Evenements } from './evenements';

describe('Evenements', () => {
  let service: Evenements;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Evenements);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should contain the initial events', () => {
    expect(service.listeEvenements().length).toBeGreaterThan(0);
  });

  it('should return an event when its ID exists', () => {
    const evenement = service.getEvenementParId(1);

    expect(evenement).toBeDefined();
    expect(evenement?.id).toBe(1);
  });

  it('should return undefined when the ID does not exist', () => {
    const evenement = service.getEvenementParId(100);

    expect(evenement).toBeUndefined();
  });
});
