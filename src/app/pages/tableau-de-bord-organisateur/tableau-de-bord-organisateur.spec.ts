import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TableauDeBordOrganisateur } from './tableau-de-bord-organisateur';

describe('TableauDeBordOrganisateur', () => {
  let component: TableauDeBordOrganisateur;
  let fixture: ComponentFixture<TableauDeBordOrganisateur>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableauDeBordOrganisateur],
    }).compileComponents();

    fixture = TestBed.createComponent(TableauDeBordOrganisateur);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
