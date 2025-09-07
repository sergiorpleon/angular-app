import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserUpdatePageTs } from './user-update.page.ts';

describe('UserUpdatePageTs', () => {
  let component: UserUpdatePageTs;
  let fixture: ComponentFixture<UserUpdatePageTs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserUpdatePageTs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserUpdatePageTs);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
