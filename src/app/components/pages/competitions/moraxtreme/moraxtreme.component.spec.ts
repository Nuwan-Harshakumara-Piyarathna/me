import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MoraxtremeComponent } from './moraxtreme.component';

describe('MoraxtremeComponent', () => {
  let component: MoraxtremeComponent;
  let fixture: ComponentFixture<MoraxtremeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MoraxtremeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MoraxtremeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
