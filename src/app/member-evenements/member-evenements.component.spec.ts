import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MemberEvenementsComponent } from './member-evenements.component';

describe('MemberEvenementsComponent', () => {
  let component: MemberEvenementsComponent;
  let fixture: ComponentFixture<MemberEvenementsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MemberEvenementsComponent]
    });
    fixture = TestBed.createComponent(MemberEvenementsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
