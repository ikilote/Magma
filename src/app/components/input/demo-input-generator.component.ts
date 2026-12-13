import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

import { Json2Js, Json2html, Json2htmlAttr, Json2htmlBody, Json2htmlRef } from '@ikilote/json2html';
import {
    FormBuilderExtended,
    MagmaDatetimeType,
    MagmaInput,
    MagmaInputCheckbox,
    MagmaInputColor,
    MagmaInputDate,
    MagmaInputElement,
    MagmaInputNumber,
    MagmaInputPassword,
    MagmaInputRadio,
    MagmaInputRadioMode,
    MagmaInputRange,
    MagmaInputSegmented,
    MagmaInputSelect,
    MagmaInputText,
    MagmaInputTextarea,
} from '@ikilote/magma';

import { Select2Data } from 'ng-select2-component';
import { Highlight } from 'ngx-highlightjs';

import { dateTypes } from '../../common/const';
import { CodeTabsComponent } from '../../demo/code-tabs.component';
import { palette, texts } from '../color-picker/demo-color-picker.component';

@Component({
    selector: 'demo-input-generator',
    templateUrl: './demo-input-generator.component.html',
    styleUrl: './demo-input-generator.component.scss',
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [
        MagmaInput,
        MagmaInputText,
        MagmaInputTextarea,
        MagmaInputColor,
        MagmaInputRadio,
        MagmaInputDate,
        MagmaInputElement,
        MagmaInputCheckbox,
        MagmaInputPassword,
        MagmaInputNumber,
        MagmaInputRange,
        MagmaInputSelect,
        MagmaInputSegmented,
        FormsModule,
        ReactiveFormsModule,
        CodeTabsComponent,
        JsonPipe,
        Highlight,
    ],
})
export class DemoInputGeneratorComponent {
    readonly jsonPipe = new JsonPipe();

    exampleData: Select2Data = [
        { label: 'test1', value: 'test1' },
        { label: 'test2', value: 'test2' },
        {
            label:
                'example of long value of selection text test for labels in this component to see what happens ' +
                'if it is too long',
            value: 'test3',
        },
    ];

    formGenerator: FormGroup<{
        label: FormControl<string>;
        desc: FormControl<string>;
        type: FormControl<
            | 'text'
            | 'textarea'
            | 'password'
            | 'color'
            | 'checkbox'
            | 'radio'
            | 'number'
            | 'select'
            | 'range'
            | 'date'
            | 'segmented'
        >;
        access: FormControl<'none' | 'value' | 'ngModel' | 'formControlName'>;
        selectedEvents: FormControl<string[]>;
        prefix: FormControl<string>;
        suffix: FormControl<string>;
        before: FormControl<string>;
        after: FormControl<string>;
        error: FormControl<string>;

        placeholder: FormControl<string>;
        placeholderAnimated: FormControl<string>;
        disabled: FormControl<boolean>;
        readonly: FormControl<boolean>;
        datalist: FormControl<boolean>;

        // text
        maxLength: FormControl<number>;
        clearCross: FormControl<boolean>;
        textCase: FormControl<'upper' | 'lower' | ''>;

        // textarea
        displayLimit: FormControl<number>;
        displaySize: FormControl<boolean>;
        autosize: FormControl<boolean>;
        monospace: FormControl<boolean>;
        height: FormControl<string>;
        minHeight: FormControl<string>;
        maxHeight: FormControl<string>;
        textareaDesc: FormControl<string>;

        // password
        eye: FormControl<boolean>;

        // radio / checkbox
        subLabel1: FormControl<string>;
        subValue1: FormControl<string>;
        subLabel2: FormControl<string>;
        subValue2: FormControl<string>;
        subLabel3: FormControl<string>;
        subValue3: FormControl<string>;
        alignMode: FormControl<'row' | 'column'>;

        // radio
        radioMode: FormControl<MagmaInputRadioMode>;

        // radio / checkbox / select
        multiple: FormControl<boolean>;

        // select
        overlay: FormControl<boolean>;

        // checkbox
        toggle: FormControl<boolean>;
        typeValue: FormControl<'default' | 'value' | 'array'>;
        returnValue: FormControl<'default' | 'value' | 'boolean'>;

        // number
        showArrows: FormControl<boolean>;
        step: FormControl<number>;
        min: FormControl<number>;
        max: FormControl<number>;
        forceMinMax: FormControl<boolean>;
        formater: FormControl<string>;
        noDecimal: FormControl<boolean>;
        noNegative: FormControl<boolean>;

        // date
        typeDate: FormControl<MagmaDatetimeType>;
        hideDatePicker: FormControl<boolean>;

        // segmented
        segmentedPattern: FormControl<string>;
        segmentedAutocomplete: FormControl<boolean>;
        segmentedMode: FormControl<'separate' | 'grouped' | 'unified'>;

        // color
        alpha: FormControl<boolean>;
        clearButton: FormControl<boolean>;
        palette: FormControl<boolean>;
        texts: FormControl<boolean>;
    }>;

    valueText = 'Test';
    valueTextarea = 'Test';
    valuePassword = '';
    valueDate = '2012-12-25';
    valueNumber = 20;
    valueRange = 20;
    valueCheckbox = ['value2'];
    valueRadio = 'value2';
    valueSelect = 'test2';
    valueColor = 'yellow';
    valueSegmented = '';

    logEvents = '';

    codeHtml = '';
    codeTs = '';

    palette = palette;
    texts = texts;

    datalistText = ['foo', 'bar', 'baz', 'qux', 'quux'];
    datalistNumber = [150, 500, 1500, 25000];
    datalistRange = [0, 20, 40, 60, 80, 100];
    datalistColor = [
        '#1b0e04',
        '#271d46',
        '#db9e77',
        '#d4a373',
        '#4e4039',
        '#d4a5a5',
        '#fdf5e6',
        '#e0b188',
        '#fda671',
        '#2e1e1b',
        '#040002',
        '#07708a',
        '#d45ec8',
        '#a3c197',
    ];

    alignMode: Select2Data = [
        { value: 'row', label: 'row' },
        { value: 'column', label: 'column' },
    ];
    typeValue: Select2Data = [
        { value: 'default', label: 'default' },
        { value: 'value', label: 'value' },
        { value: 'array', label: 'array' },
    ];
    returnValue: Select2Data = [
        { value: 'default', label: 'default' },
        { value: 'value', label: 'value' },
        { value: 'boolean', label: 'boolean' },
    ];
    radioMode: Select2Data = [
        { label: 'radio', value: 'radio' },
        { label: 'badge', value: 'badge' },
        { label: 'pill', value: 'pill' },
    ];

    segmentedMode: Select2Data = [
        { value: 'separate', label: 'separate' },
        { value: 'grouped', label: 'grouped' },
        { value: 'unified', label: 'unified' },
    ];

    textCaseOptions: Select2Data = [
        { value: '', label: 'none' },
        { value: 'upper', label: 'upper' },
        { value: 'lower', label: 'lower' },
    ];

    typesDate = dateTypes;

    constructor() {
        const fbe = inject(FormBuilderExtended);

        this.formGenerator = fbe.groupWithError({
            type: {
                default: 'text' as
                    | 'number'
                    | 'select'
                    | 'textarea'
                    | 'text'
                    | 'password'
                    | 'color'
                    | 'checkbox'
                    | 'radio'
                    | 'range'
                    | 'date'
                    | 'segmented',
            },
            access: { default: 'none' as 'value' | 'none' | 'ngModel' | 'formControlName' },
            selectedEvents: { default: [] as string[] },
            label: { default: '' },
            desc: { default: '' },
            error: { default: '' },
            prefix: { default: '' },
            suffix: { default: '' },
            before: { default: '' },
            after: { default: '' },
            placeholder: { default: '' },
            placeholderAnimated: { default: '' },
            disabled: { default: false },
            readonly: { default: false },
            datalist: { default: false },
            // text
            maxLength: { default: 0, emptyOnInit: true },
            clearCross: { default: false },
            textCase: { default: '' as 'upper' | 'lower' | '' },
            // textarea
            displayLimit: { default: 0, emptyOnInit: true },
            displaySize: { default: false },
            autosize: { default: false },
            monospace: { default: false },
            height: { default: '' },
            minHeight: { default: '' },
            maxHeight: { default: '' },
            textareaDesc: { default: '' },
            // password
            eye: { default: false },
            // radio / checkbox
            subLabel1: { default: 'input label 1' },
            subValue1: { default: 'value1' },
            subLabel2: { default: 'input label 2' },
            subValue2: { default: 'value2' },
            subLabel3: { default: 'input label 3' },
            subValue3: { default: 'value3' },
            alignMode: { default: 'row' as 'row' | 'column' },
            // radio
            radioMode: { default: '' as MagmaInputRadioMode },
            // radio / checkbox / select
            multiple: { default: false },
            // select
            overlay: { default: false },
            // checkbox
            toggle: { default: false },
            typeValue: { default: 'default' as 'default' | 'value' | 'array' },
            returnValue: { default: 'default' as 'default' | 'value' | 'boolean' },
            // number
            showArrows: { default: false },
            step: { default: 0, emptyOnInit: true },
            min: { default: 0, emptyOnInit: true },
            max: { default: 0, emptyOnInit: true },
            forceMinMax: { default: false },
            formater: { default: '#,##0' },
            noDecimal: { default: false },
            noNegative: { default: false },
            // date
            hideDatePicker: { default: false },
            typeDate: { default: '' as MagmaDatetimeType },
            // segmented
            segmentedPattern: { default: '000000' },
            segmentedAutocomplete: { default: false },
            segmentedMode: { default: 'separate' as 'separate' | 'grouped' | 'unified' },
            // color
            alpha: { default: false },
            clearButton: { default: false },
            palette: { default: false },
            texts: { default: false },
        });
        this.codeGeneration();
        this.formGenerator.valueChanges.subscribe(() => {
            this.codeGeneration();
        });
    }

    codeGeneration() {
        const value = this.formGenerator.value;
        const body: Json2htmlRef[] = [];
        const attrInput: Json2htmlAttr = {};

        const json: Json2htmlRef = {
            tag: 'mg-input',
            attrs: attrInput,
            body,
        };
        const attrs: Json2htmlAttr = json.attrs!;

        if (value.type === 'checkbox') {
            if (value.typeValue) {
                attrInput['typeValue'] = value.typeValue;
            }
            if (value.returnValue) {
                attrInput['returnValue'] = value.returnValue;
            }
        }

        if (value.label) {
            const jsonLabel: Json2htmlRef = {
                tag: 'mg-input-label',
                body: value.label,
                inline: true,
            };
            body.push(jsonLabel);
        }
        if (value.before) {
            const jsonLabel: Json2htmlRef = {
                tag: 'mg-input-before',
                body: value.before,
                inline: true,
            };
            body.push(jsonLabel);
        }
        if (value.prefix) {
            const jsonLabel: Json2htmlRef = {
                tag: 'mg-input-prefix',
                body: value.prefix,
                inline: true,
            };
            body.push(jsonLabel);
        }
        if (value.type === 'radio' || value.type === 'checkbox') {
            if (value.alignMode === 'column') {
                attrInput['alignMode'] = value.alignMode;
            }
        }
        if (value.type) {
            this.addType(body, value.type, value.subLabel1, value.subValue1);

            if ((value.type === 'radio' || (value.type === 'checkbox' && value.multiple)) && value.subLabel1) {
                this.addType(body, value.type, value.subLabel2, value.subValue2);

                this.addType(body, value.type, value.subLabel3, value.subValue3);
            }
        }

        if (value.label) {
            attrs['contextMenuDisabled'] = null;
        }

        if (value.suffix) {
            const jsonLabel: Json2htmlRef = {
                tag: 'mg-input-suffix',
                body: value.suffix,
                inline: true,
            };
            body.push(jsonLabel);
        }
        if (value.after) {
            const jsonLabel: Json2htmlRef = {
                tag: 'mg-input-after',
                body: value.after,
                inline: true,
            };
            body.push(jsonLabel);
        }
        if (value.error) {
            const jsonLabel: Json2htmlRef = {
                tag: 'mg-input-error',
                body: value.error,
                inline: true,
            };
            body.push(jsonLabel);
        }
        if (value.desc) {
            const jsonDesc: Json2htmlRef = {
                tag: 'mg-input-desc',
                body: value.desc,
                inline: true,
            };
            body.push(jsonDesc);
        }

        this.codeHtml = new Json2html(json).toString();

        // ------------------- TS --------------------------------------

        const imports = [];
        let data = '';
        switch (value.type) {
            case 'text':
                imports.push(`MagmaInputText`);
                break;
            case 'textarea':
                imports.push(`MagmaInputTextarea`);
                break;
            case 'password':
                imports.push(`MagmaInputPassword`);
                break;
            case 'color':
                imports.push(`MagmaInputColor`);
                break;
            case 'radio':
                imports.push(`MagmaInputRadio`);
                break;
            case 'checkbox':
                imports.push(`MagmaInputCheckbox`);
                break;
            case 'number':
                imports.push(`MagmaInputNumber`);
                break;
            case 'range':
                imports.push(`MagmaInputRange`);
                break;
            case 'date':
                imports.push(`MagmaInputDate`);
                break;
            case 'segmented':
                imports.push(`MagmaInputSegmented`);
                break;
            case 'select':
                imports.push(`MagmaInputSelect`);
                data += `data: Select2Data = [
        { label: 'test1', value: 'test1' },
        { label: 'test2', value: 'test2' },
        {
            label:
                'example of long value of selection text test for ' +
                'labels in this component to see what happens ' +
                'if it is too long',
            value: 'test3',
        },
    ];
    `;
                break;
        }
        if (value.label || value.desc || value.error || value.prefix || value.suffix || value.textareaDesc) {
            imports.push(`MagmaInputElement`);
        }
        if ((value.access === 'ngModel' || value.access === 'value') && value.type) {
            data +=
                `value = ` +
                this.jsonPipe.transform(
                    (this as any)['value' + value.type[0].toUpperCase() + value.type.substring(1)],
                ) +
                ';';
        }
        if (value.access === 'ngModel' && value.type) {
            imports.push('FormsModule');
        } else if (value.access === 'formControlName' && value.type) {
            let type = 'string';
            if (value.type == 'number') {
                type = value.type;
            } else if (value.type === 'checkbox') {
                if (value.multiple || value.typeValue === 'array') {
                    if (value.returnValue === 'boolean') {
                        type = 'boolean[]';
                    } else {
                        type = 'string[]';
                    }
                } else {
                    if (value.returnValue === 'value') {
                        type = 'string';
                    } else {
                        type = 'boolean';
                    }
                }
            }

            imports.push('ReactiveFormsModule');
            data +=
                `private readonly fbe = inject(FormBuilderExtended);

    readonly form: FormGroup<{
        field: FormControl<${type}>;
    }>

    constructor() {
        this.form = this.fbe.groupWithError({
            field: { default: ` +
                this.jsonPipe.transform(
                    (this as any)['value' + value.type[0].toUpperCase() + value.type.substring(1)],
                ) +
                ` },
        });
    }
    `;
        }

        const selectedEvents = value.selectedEvents ?? [];
        const eventMethods = selectedEvents
            .map(event => {
                const handlerName = 'on' + event[0].toUpperCase() + event.slice(1);
                return `\n    ${handlerName}(value: any) { console.log('${event}', value); }`;
            })
            .join('\n    ');

        this.codeTs = `import { MagmaInput, ${imports.join(', ')} } from '@ikilote/magma';

@Component({
    selector: 'my-component',
    templateUrl: './my-component.component.html',
    styleUrl: './my-component.component.scss',
    imports: [
        MagmaInput,
        ${imports.join(',\n        ')}
    ],
})
export class DemoInputGeneratorComponent {
    ${data}${eventMethods ? eventMethods + '\n' : ''}}
`;
    }

    onEvent(name: string, value: any) {
        console.log(this.formGenerator.value.selectedEvents, name);
        if (this.formGenerator.value.selectedEvents?.includes(name)) {
            this.logEvents += `${new Date().toISOString().substring(14, 23)} ${name}: ${JSON.stringify(value)}\n`;
        }
    }

    addType(body: Json2htmlRef[], type: string, label?: string, value?: string) {
        const fgValue = this.formGenerator.value;
        const bodyInput: Json2htmlBody = [];
        const attrInput: Json2htmlAttr = {};
        const jsonInput: Json2htmlRef = {
            tag: 'mg-input-' + type,
            attrs: attrInput,
            body: bodyInput,
        };

        switch (fgValue.access) {
            case 'none':
                break;
            case 'value':
                attrInput['[value]'] = 'value';
                break;
            case 'ngModel':
                attrInput['[(ngModel)]'] = 'value';
                break;
            case 'formControlName':
                attrInput['formControlName'] = 'field';
                break;
        }

        if ((type === 'radio' || type === 'checkbox') && (value || label)) {
            if (label) {
                bodyInput.push(label);
            }
            attrInput['value'] = value;
            if (type === 'radio' && fgValue.radioMode && fgValue.radioMode !== 'radio') {
                attrInput['variant'] = fgValue.radioMode;
            }
            if (type === 'checkbox' && fgValue.toggle) {
                attrInput['mode'] = 'toggle';
            }
        }

        if (fgValue.disabled) {
            attrInput['disabled'] = null;
        }
        if (fgValue.readonly) {
            attrInput['readonly'] = null;
        }
        if (type === 'select') {
            attrInput['[data]'] = 'data';
        }
        if (type === 'number' || type === 'range') {
            if ((fgValue.step || 0) > 0) {
                attrInput['step'] = fgValue.step;
            }
            if (fgValue.min || fgValue.min === 0) {
                attrInput['min'] = fgValue.min;
            }
            if (fgValue.max || fgValue.max === 0) {
                attrInput['max'] = fgValue.max;
            }
        }
        if (type === 'range') {
            if (fgValue.datalist) {
                attrInput['[datalist]'] = `[${this.datalistRange}]`.replaceAll(',', ', ');
            }
        }
        if (type === 'number') {
            if (fgValue.forceMinMax) {
                attrInput['forceMinMax'] = null;
            }
            if (fgValue.formater) {
                attrInput['formater'] = fgValue.formater;
            }
            if (fgValue.showArrows) {
                attrInput['showArrows'] = null;
            }
            if (fgValue.noDecimal) {
                attrInput['noDecimal'] = null;
            }
            if (fgValue.noNegative) {
                attrInput['noNegative'] = null;
            }
            if (fgValue.datalist) {
                attrInput['[datalist]'] = `[${this.datalistNumber}]`.replaceAll(',', ', ');
            }
        }
        if (type === 'color') {
            if (fgValue.alpha) {
                attrInput['alpha'] = null;
            }
            if (fgValue.clearButton) {
                attrInput['clearButton'] = null;
            }
            if (fgValue.palette) {
                attrInput['[palette]'] = `['${this.palette}']`.replaceAll(',#', "', '#");
            }
            if (fgValue.texts) {
                attrInput['[texts]'] = new Json2Js(this.texts).toString();
            }
            if (fgValue.datalist) {
                attrInput['[datalist]'] = `['${this.datalistColor}']`.replaceAll(',#', "', '#");
            }
        }
        if (type === 'textarea') {
            if (
                (fgValue.maxLength || fgValue.maxLength === 0) &&
                (fgValue.displayLimit || fgValue.displayLimit === 0)
            ) {
                attrInput['displayLimit'] = fgValue.displayLimit;
            }
            if (fgValue.displaySize) {
                attrInput['displaySize'] = null;
            }
            if (fgValue.autosize) {
                attrInput['autosize'] = null;
            }
            if (fgValue.height) {
                attrInput['height'] = fgValue.height;
            }
            if (fgValue.minHeight) {
                attrInput['minHeight'] = fgValue.minHeight;
            }
            if (fgValue.maxHeight) {
                attrInput['maxHeight'] = fgValue.maxHeight;
            }
            if (fgValue.textareaDesc) {
                bodyInput.push({
                    tag: 'mg-input-textarea-desc',
                    body: fgValue.textareaDesc,
                });
            }
        }
        if (type === 'textarea' || type === 'text') {
            if (fgValue.maxLength || fgValue.maxLength === 0) {
                attrInput['maxlength'] = fgValue.maxLength;
            }
        }
        if (type === 'date') {
            if (fgValue.typeDate) {
                attrInput['type'] = fgValue.typeDate;
            }
            if (fgValue.hideDatePicker) {
                attrInput['hideDatePicker'] = null;
            }
        }
        if (type === 'text') {
            if (fgValue.clearCross) {
                attrInput['clearCross'] = null;
            }
            if (fgValue.textCase) {
                attrInput['textCase'] = fgValue.textCase;
            }
            if (fgValue.datalist) {
                attrInput['[datalist]'] = `['${this.datalistText}']`.replaceAll(',', "', '");
            }
        }
        if (type === 'segmented') {
            if (fgValue.segmentedPattern) {
                attrInput['pattern'] = fgValue.segmentedPattern;
            }
            if (fgValue.segmentedMode && fgValue.segmentedMode !== 'separate') {
                attrInput['mode'] = fgValue.segmentedMode;
            }
            if (fgValue.segmentedAutocomplete) {
                attrInput['autocomplete'] = null;
            }
        }
        if (type === 'number' || type === 'textarea' || type === 'text' || type === 'password' || type === 'select') {
            if (fgValue.placeholder !== '') {
                attrInput['placeholder'] = fgValue.placeholder;

                if (fgValue.placeholderAnimated !== '') {
                    attrInput['placeholderAnimated'] = fgValue.placeholderAnimated;
                }
            }
        }

        const selected = fgValue.selectedEvents ?? [];
        for (const event of selected) {
            const handlerName = 'on' + event[0].toUpperCase() + event.slice(1);
            attrInput[`(${event})`] = `${handlerName}($event)`;
        }

        body.push(jsonInput);
    }
}
