import { Component, ElementRef, booleanAttribute, input, viewChildren } from '@angular/core';
import { NG_VALIDATORS, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';

import { MagmaInputCommon } from './input-common';

import { MagmaTextareaAutosizeDirective } from '../../directives/textarea-autosize.directive';
import { numberAttributeOrUndefined } from '../../utils/coercion';
import { MagmaRollingNumber } from '../rolling-number/rolling-number.component';

let counter = 0;

@Component({
    selector: 'mg-input-textarea',
    templateUrl: './input-textarea.component.html',
    styleUrl: './input-textarea.component.scss',
    imports: [ReactiveFormsModule, MagmaTextareaAutosizeDirective, MagmaRollingNumber],
    providers: [
        { provide: MagmaInputCommon, useExisting: MagmaInputTextarea },
        { provide: NG_VALUE_ACCESSOR, useExisting: MagmaInputTextarea, multi: true },
        { provide: NG_VALIDATORS, useExisting: MagmaInputTextarea, multi: true },
    ],
    host: {
        '[id]': '_id()',
        '[style.--min]': 'minHeight()',
        '[style.--max]': 'maxHeight()',
        '[style.--default]': 'height()',
        '[class.monospace]': 'monospace()',
    },
})
export class MagmaInputTextarea extends MagmaInputCommon {
    override readonly componentName = 'input-textarea';
    protected override counter = counter++;

    readonly input = viewChildren<ElementRef<HTMLTextAreaElement>>('input');

    readonly autosize = input(false, { transform: booleanAttribute });
    readonly monospace = input(false, { transform: booleanAttribute });
    readonly maxlength = input(undefined, { transform: numberAttributeOrUndefined });
    readonly displayLimit = input(undefined, { transform: numberAttributeOrUndefined });
    readonly displaySize = input(undefined, { transform: booleanAttribute });
    readonly height = input<string>();
    readonly maxHeight = input<string>();
    readonly minHeight = input<string>();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Angular signal inputs cannot be cleanly overridden to undefined
    override readonly datalist: any = undefined; // not for textarea

    override get inputElement(): HTMLTextAreaElement {
        return this.input()?.[0]?.nativeElement;
    }

    override writeValue(value: unknown): void {
        super.writeValue(value);
        if (this.inputElement) {
            this.inputElement.value = (value as string) ?? '';
        }
    }

    changeValue(event: Event) {
        event.stopPropagation();
        const value = ((event as InputEvent).target as HTMLTextAreaElement).value;
        this.onChange(value);
        this.update.emit(value);
    }

    inputValue(event: Event) {
        const value = ((event as InputEvent).target as HTMLTextAreaElement).value;
        this.onChange(value);
        this.valueChange.emit(value);
    }

    focus(focus: boolean) {
        if (!focus) {
            this.onTouched();
            if (this.ngControl?.control) {
                this.validate(this.ngControl.control);
            }
        }
    }
}
