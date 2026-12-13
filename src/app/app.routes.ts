import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./home/demo-home.component').then(m => m.DemoHomeComponent),
    },
    {
        path: 'home',
        pathMatch: 'full',
        loadComponent: () => import('./doc/demo-doc.component').then(m => m.DemoDocComponent),
    },
    {
        path: 'component',
        children: [
            {
                path: 'avatar',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./components/avatar/demo-avatar.component').then(m => m.DemoAvatarComponent),
            },
            {
                path: 'badge',
                pathMatch: 'full',
                loadComponent: () => import('./components/badge/demo-badge.component').then(m => m.DemoBadgeComponent),
            },
            {
                path: 'block',
                pathMatch: 'full',
                loadComponent: () => import('./components/block/demo-block.component').then(m => m.DemoBlockComponent),
            },
            {
                path: 'breadcrumbs',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./components/breadcrumbs/demo-breadcrumbs.component').then(m => m.DemoBreadcrumbsComponent),
            },
            {
                path: 'card',
                pathMatch: 'full',
                loadComponent: () => import('./components/card/demo-card.component').then(m => m.DemoCardComponent),
            },
            {
                path: 'tag-list',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./components/tag-list/demo-tag-list.component').then(m => m.DemoTagListComponent),
            },
            {
                path: 'timeline',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./components/timeline/demo-timeline.component').then(m => m.DemoTimelineComponent),
            },
            {
                path: 'color-picker',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./components/color-picker/demo-color-picker.component').then(
                        m => m.DemoColorPickerComponent,
                    ),
            },
            {
                path: 'datetime-picker',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./components/datetime-picker/demo-datetime-picker.component').then(
                        m => m.DemoDatetimePickerComponent,
                    ),
            },
            {
                path: 'light-dark',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./components/light-dark/demo-light-dark.component').then(m => m.DemoLightDarkComponent),
            },
            {
                path: 'vision-theme',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./components/vision-theme/demo-vision-theme.component').then(
                        m => m.DemoVisionThemeComponent,
                    ),
            },
            {
                path: 'context-menu',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./components/context-menu/demo-context-menu.component').then(
                        m => m.DemoContextMenuComponent,
                    ),
            },
            {
                path: 'contrib-calendar',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./components/contrib-calendar/demo-contrib-calendar.component').then(
                        m => m.DemoContribCalendarComponent,
                    ),
            },
            {
                path: 'ellipsis-button',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./components/ellipsis-button/demo-ellipsis-button.component').then(
                        m => m.DemoEllipsisButtonComponent,
                    ),
            },
            {
                path: 'dialog',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./components/dialog/demo-dialog.component').then(m => m.DemoDialogComponent),
            },
            {
                path: 'accordion',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./components/accordion/demo-accordion.component').then(m => m.DemoAccordionComponent),
            },
            {
                path: 'expansion-panel',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./components/expansion-panel/demo-expansion-panel.component').then(
                        m => m.DemoExpansionPanelComponent,
                    ),
            },
            {
                path: 'menubar',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./components/menubar/demo-menubar.component').then(m => m.DemoMenubarComponent),
            },
            {
                path: 'input',
                pathMatch: 'full',
                loadComponent: () => import('./components/input/demo-input.component').then(m => m.DemoInputComponent),
            },
            {
                path: 'table',
                pathMatch: 'full',
                loadComponent: () => import('./components/table/demo-table.component').then(m => m.DemoTableComponent),
            },
            {
                path: 'tabs',
                pathMatch: 'full',
                loadComponent: () => import('./components/tabs/demo-tabs.component').then(m => m.DemoTabsComponent),
            },
            {
                path: 'message',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./components/message/demo-message.component').then(m => m.DemoMessageComponent),
            },
            {
                path: 'paginate',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./components/paginate/demo-paginate.component').then(m => m.DemoPaginateComponent),
            },
            {
                path: 'progress',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./components/progress/demo-progress.component').then(m => m.DemoProgressComponent),
            },
            {
                path: 'rolling-number',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./components/rolling-number/demo-rolling-number.component').then(
                        m => m.DemoRollingNumberComponent,
                    ),
            },
            {
                path: 'spinner',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./components/spinner/demo-spinner.component').then(m => m.DemoSpinnerComponent),
            },
            {
                path: 'loader',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./components/loader/demo-loader.component').then(m => m.DemoLoaderComponent),
            },
            {
                path: 'loader-block',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./components/loader-block/demo-loader-block.component').then(
                        m => m.DemoLoaderBlockComponent,
                    ),
            },
            {
                path: 'walkthrough',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./components/walkthrough/demo-walkthrough.component').then(m => m.DemoWalkthroughComponent),
            },
            {
                path: 'window',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./components/window/demo-window.component').then(m => m.DemoWindowComponent),
            },
        ],
    },
    {
        path: 'directive',
        children: [
            {
                path: 'card-3d',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./directives/card-3d/demo-card-3d.component').then(m => m.DemoCard3dComponent),
            },
            {
                path: 'drag-scroll',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./directives/drag-scroll/demo-drag-scroll.component').then(m => m.DemoDragScrollComponent),
            },
            {
                path: 'click-enter',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./directives/click-enter/demo-click-enter.component').then(m => m.DemoClickEnterComponent),
            },
            {
                path: 'scrollable',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./directives/scrollable/demo-scrollable.component').then(m => m.DemoScrollableComponent),
            },
            {
                path: 'click-outside',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./directives/click-outside/demo-click-outside.component').then(
                        m => m.DemoClickOutsideComponent,
                    ),
            },
            {
                path: 'limit-focus',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./directives/limit-focus/demo-limit-focus.component').then(m => m.DemoLimitFocusComponent),
            },
            {
                path: 'ng-init',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./directives/ng-init/demo-ng-init.component').then(m => m.DemoNgInitComponent),
            },
            {
                path: 'ng-model-change-debounced',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./directives/ng-model-change-debounced/demo-ng-model-change-debounced.component').then(
                        m => m.DemoNgModelChangeDebouncedComponent,
                    ),
            },
            {
                path: 'sortable',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./directives/sortable/demo-sortable.component').then(m => m.DemoSortableComponent),
            },
            {
                path: 'stop-propagation',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./directives/stop-propagation/demo-stop-propagation.component').then(
                        m => m.DemoStopPropagationComponent,
                    ),
            },
            {
                path: 'popover',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./directives/popover/demo-popover.component').then(m => m.DemoPopoverComponent),
            },
            {
                path: 'tooltip',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./directives/tooltip/demo-tooltip.component').then(m => m.DemoTooltipComponent),
            },
            {
                path: 'textarea-autosize',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./directives/textarea-autosize/demo-textarea-autosize.component').then(
                        m => m.DemoTextareaAutosizeComponent,
                    ),
            },
        ],
    },
    {
        path: 'pipe',
        children: [
            {
                path: 'array-filter',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./pipes/array-filter/demo-array-filter.component').then(m => m.DemoArrayFilterComponent),
            },
            {
                path: 'class-list',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./pipes/class-list/demo-class-list.component').then(m => m.DemoClassListComponent),
            },
            {
                path: 'math',
                pathMatch: 'full',
                loadComponent: () => import('./pipes/math/demo-math.component').then(m => m.DemoMathComponent),
            },
            {
                path: 'num-format',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./pipes/num-format/demo-num-format.component').then(m => m.DemoNumFormatComponent),
            },
            {
                path: 'repeat-for',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./pipes/repeat-for/demo-repeat-for.component').then(m => m.DemoeRepeatForComponent),
            },
            {
                path: 'file-size',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./pipes/file-size/demo-file-size.component').then(m => m.DemoFileSizeComponent),
            },
            {
                path: 'str-replace',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./pipes/str-replace/demo-str-replace.component').then(m => m.DemoStrReplaceComponent),
            },
            {
                path: 'string',
                pathMatch: 'full',
                loadComponent: () => import('./pipes/string/demo-string.component').then(m => m.DemoStringComponent),
            },
        ],
    },
    {
        path: 'service',
        children: [
            {
                path: 'cache',
                pathMatch: 'full',
                loadComponent: () => import('./services/cache/demo-cache.component').then(m => m.DemoCacheComponent),
            },
            {
                path: 'cookie-consent',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./services/cookie-consent/demo-cookie-consent.component').then(
                        m => m.DemoCookieConsentComponent,
                    ),
            },
            {
                path: 'form-builder-extended',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./services/form-builder-extended/demo-form-builder-extended.component').then(
                        m => m.DemoFormBuilderExtended,
                    ),
            },
            {
                path: 'vision-theme',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./services/vision-theme/demo-vision-theme-service.component').then(
                        m => m.DemoVisionThemeServiceComponent,
                    ),
            },
            {
                path: 'windows',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./services/windows/demo-windows.component').then(m => m.DemoWindowsComponent),
            },
            {
                path: 'messages',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./services/messages/demo-info-messages.component').then(m => m.DemoInfoMessageComponent),
            },
            {
                path: 'logger',
                pathMatch: 'full',
                loadComponent: () => import('./services/logger/demo-logger.component').then(m => m.DemoLoggerComponent),
            },
            {
                path: 'pointer-mode',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./services/pointer-mode/demo-pointer-mode.component').then(m => m.DemoPointerModeComponent),
            },
        ],
    },
    {
        path: 'utils',
        children: [
            {
                path: 'array',
                pathMatch: 'full',
                loadComponent: () => import('./utils/array/demo-array.component').then(m => m.DemoArrayComponent),
            },
            {
                path: 'clipboard',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./utils/clipboard/demo-clipboard.component').then(m => m.DemoClipboardComponent),
            },
            {
                path: 'css',
                pathMatch: 'full',
                loadComponent: () => import('./utils/css/demo-css.component').then(m => m.DemoCSSComponent),
            },
            {
                path: 'coercion',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./utils/coercion/demo-coercion.component').then(m => m.DemoCoercionComponent),
            },
            {
                path: 'cookies',
                pathMatch: 'full',
                loadComponent: () => import('./utils/cookies/demo-cookies.component').then(m => m.DemoCookiesComponent),
            },
            {
                path: 'date',
                pathMatch: 'full',
                loadComponent: () => import('./utils/date/demo-date.component').then(m => m.DemoDateComponent),
            },
            {
                path: 'dom',
                pathMatch: 'full',
                loadComponent: () => import('./utils/dom/demo-dom.component').then(m => m.DemoDomComponent),
            },
            {
                path: 'email',
                pathMatch: 'full',
                loadComponent: () => import('./utils/email/demo-email.component').then(m => m.DemoEmailComponent),
            },
            {
                path: 'enum',
                pathMatch: 'full',
                loadComponent: () => import('./utils/enum/demo-enum.component').then(m => m.DemoEnumComponent),
            },
            {
                path: 'file',
                pathMatch: 'full',
                loadComponent: () => import('./utils/file/demo-file.component').then(m => m.DemoFileComponent),
            },
            {
                path: 'json',
                pathMatch: 'full',
                loadComponent: () => import('./utils/json/demo-json.component').then(m => m.DemoJsonComponent),
            },
            {
                path: 'number',
                pathMatch: 'full',
                loadComponent: () => import('./utils/number/demo-number.component').then(m => m.DemoNumberComponent),
            },
            {
                path: 'object',
                pathMatch: 'full',
                loadComponent: () => import('./utils/object/demo-object.component').then(m => m.DemoObjectComponent),
            },
            {
                path: 'text',
                pathMatch: 'full',
                loadComponent: () => import('./utils/text/demo-text.component').then(m => m.DemoTextComponent),
            },
            {
                path: 'subscriptions',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./utils/subscriptions/demo-subscriptions.component').then(
                        m => m.DemoSubscriptionsComponent,
                    ),
            },
            {
                path: 'other',
                pathMatch: 'full',
                loadComponent: () => import('./utils/other/demo-other.component').then(m => m.DemoOtherComponent),
            },
        ],
    },
    {
        path: 'style',
        children: [
            {
                path: 'buttons-links',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./styles/buttons/demo-buttons.component').then(m => m.DemoButtonsComponent),
            },
            {
                path: 'inputs',
                pathMatch: 'full',
                loadComponent: () => import('./styles/inputs/demo-inputs.component').then(m => m.DemoInputsComponent),
            },
            {
                path: 'icons',
                pathMatch: 'full',
                loadComponent: () => import('./styles/icons/demo-icons.component').then(m => m.DemoIconsComponent),
            },
            {
                path: 'grid',
                pathMatch: 'full',
                loadComponent: () => import('./styles/grid/demo-grid.component').then(m => m.DemoGridComponent),
            },
            {
                path: 'palette',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./styles/palette/demo-palette.component').then(m => m.DemoPaletteComponent),
            },
            {
                path: 'chips',
                pathMatch: 'full',
                loadComponent: () => import('./styles/chips/demo-chips.component').then(m => m.DemoChipsComponent),
            },
            {
                path: 'status',
                pathMatch: 'full',
                loadComponent: () => import('./styles/status/demo-status.component').then(m => m.DemoStatusComponent),
            },
            {
                path: 'accessibility',
                pathMatch: 'full',
                loadComponent: () =>
                    import('./styles/accessibility/demo-accessibility.component').then(
                        m => m.DemoAccessibilityComponent,
                    ),
            },
        ],
    },
    {
        path: '**',
        redirectTo: '/',
    },
];
