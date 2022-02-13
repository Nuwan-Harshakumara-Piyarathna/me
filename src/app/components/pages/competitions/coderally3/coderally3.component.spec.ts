import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Coderally3Component } from './coderally3.component';

describe('Coderally3Component', () => {
  let component: Coderally3Component;
  let fixture: ComponentFixture<Coderally3Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Coderally3Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Coderally3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
