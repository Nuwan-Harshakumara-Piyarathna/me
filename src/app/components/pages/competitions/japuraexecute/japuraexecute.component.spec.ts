import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JapuraexecuteComponent } from './japuraexecute.component';

describe('JapuraexecuteComponent', () => {
  let component: JapuraexecuteComponent;
  let fixture: ComponentFixture<JapuraexecuteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ JapuraexecuteComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(JapuraexecuteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
