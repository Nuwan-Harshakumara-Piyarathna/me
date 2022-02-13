import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrextremeComponent } from './prextreme.component';

describe('PrextremeComponent', () => {
  let component: PrextremeComponent;
  let fixture: ComponentFixture<PrextremeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrextremeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PrextremeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
