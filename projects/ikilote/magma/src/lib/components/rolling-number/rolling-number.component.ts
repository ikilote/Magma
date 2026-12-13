import { Component, input, numberAttribute } from '@angular/core';

@Component({
    selector: 'mg-rolling-number',
    styleUrl: './rolling-number.component.css',
    templateUrl: './rolling-number.component.html',
})
export class MagmaRollingNumber {
    value = input(0, { transform: numberAttribute });

    separator = input('');
}
