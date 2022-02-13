import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LetmehackComponent } from './letmehack.component';

describe('LetmehackComponent', () => {
  let component: LetmehackComponent;
  let fixture: ComponentFixture<LetmehackComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LetmehackComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LetmehackComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
