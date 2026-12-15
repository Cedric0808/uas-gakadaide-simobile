import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PetaCabangPage } from './peta-cabang.page';

describe('PetaCabangPage', () => {
  let component: PetaCabangPage;
  let fixture: ComponentFixture<PetaCabangPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PetaCabangPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
