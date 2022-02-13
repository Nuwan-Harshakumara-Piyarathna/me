import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Japuraexecute4Component } from './japuraexecute4.component';

describe('Japuraexecute4Component', () => {
  let component: Japuraexecute4Component;
  let fixture: ComponentFixture<Japuraexecute4Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Japuraexecute4Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Japuraexecute4Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
