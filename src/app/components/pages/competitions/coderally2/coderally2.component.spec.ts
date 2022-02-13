import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Coderally2Component } from './coderally2.component';

describe('Coderally2Component', () => {
  let component: Coderally2Component;
  let fixture: ComponentFixture<Coderally2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Coderally2Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Coderally2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
