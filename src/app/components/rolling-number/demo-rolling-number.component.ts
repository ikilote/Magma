import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

import { Json2html, Json2htmlAttr, Json2htmlBody, Json2htmlRef } from '@ikilote/json2html';
import {
    FormBuilderExtended,
    MagmaInput,
    MagmaInputElement,
    MagmaInputNumber,
    MagmaInputText,
    MagmaTableModule,
    MagmaTabsModule,
} from '@ikilote/magma';

import { MagmaRollingNumber } from '../../../../projects/ikilote/magma/src/lib/components/rolling-number/rolling-number.component';
import { CodeTabsComponent } from '../../demo/code-tabs.component';

@Component({
    selector: 'demo-rolling-number',
    styleUrl: './demo-rolling-number.component.scss',
    templateUrl: './demo-rolling-number.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [
        CodeTabsComponent,
        FormsModule,
        ReactiveFormsModule,
        MagmaInput,
        MagmaInputElement,
        MagmaInputNumber,
        MagmaInputText,
        MagmaTabsModule,
        MagmaTableModule,
        MagmaRollingNumber,
    ],
})
export class DemoRollingNumberComponent {
    readonly fb = inject(FormBuilderExtended);

    ctrlForm: FormGroup<{
        value: FormControl<number>;
        separator: FormControl<string>;
    }>;

    codeHtml = '';
    codeTs = `import {
    MagmaRollingNumber
} from '@ikilote/magma';

@Component({
    selector: 'my-component',
    templateUrl: './my-component.component.html',
    styleUrl: './my-component.component.scss',
    imports: [
        MagmaRollingNumber,
    ],
})
export class DemoRollingNumberComponent {
}`;

    constructor() {
        this.ctrlForm = this.fb.groupWithError({
            value: { default: 123456 },
            separator: { default: ',' },
        });
        this.codeGeneration();
        this.ctrlForm.valueChanges.subscribe(() => {
            this.codeGeneration();
        });
    }

    codeGeneration() {
        const value = this.ctrlForm.value;
        // tag root

        const body: Json2htmlBody = [];

        const json: Json2htmlRef = {
            tag: 'mg-rolling-number',
            attrs: {},
            body,
        };
        const attrs: Json2htmlAttr = json.attrs!;

        // tag attr

        if (value.value) {
            attrs['value'] = value.value;
        }
        if (value.separator) {
            attrs['separator'] = value.separator;
        }

        this.codeHtml = new Json2html(json).toString();
    }
}
