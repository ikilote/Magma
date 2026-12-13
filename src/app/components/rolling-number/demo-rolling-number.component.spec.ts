import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DemoRollingNumberComponent } from './demo-rolling-number.component';

describe('DemoRollingNumberComponent', () => {
    let component: DemoRollingNumberComponent;
    let fixture: ComponentFixture<DemoRollingNumberComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [DemoRollingNumberComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(DemoRollingNumberComponent);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
