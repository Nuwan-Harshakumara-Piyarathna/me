import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartnpkComponent } from './smartnpk.component';

describe('SmartnpkComponent', () => {
  let component: SmartnpkComponent;
  let fixture: ComponentFixture<SmartnpkComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmartnpkComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmartnpkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
