import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubjectsvalueComponent } from './subjectsvalue.component';

describe('SubjectsvalueComponent', () => {
  let component: SubjectsvalueComponent;
  let fixture: ComponentFixture<SubjectsvalueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubjectsvalueComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubjectsvalueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
