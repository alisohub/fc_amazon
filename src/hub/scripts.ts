import { DEPARTMENT_CONFIG } from "@shared/constants";
import { HUB_LANGUAGE } from '@shared/locale';

function createSettingsDrawer(
    renderBody: (content: HTMLElement, signal: AbortSignal) => void
): (container: HTMLElement) => void {
    return (container: HTMLElement) => {
        if ((container as any)._abortController) {
            (container as any)._abortController.abort();
        }
        const controller = new AbortController();
        (container as any)._abortController = controller;

        container.innerHTML = `
            <div class="sh-adv-container"></div>
            <div class="sh-adv-toggle-wrap">
                <span class="sh-adv-text">${HUB_LANGUAGE.advSettings}</span>
            </div>
        `;

        const content = container.querySelector('.sh-adv-container') as HTMLElement;
        const toggleBtn = container.querySelector('.sh-adv-text') as HTMLElement;

        toggleBtn.addEventListener('click', () => {
            content.classList.toggle('sh-expanded');
        }, { signal: controller.signal });

        renderBody(content, controller.signal);
    };
}

export const getScriptsConfig = (getCurrentDep: () => Department): ScriptDefinition[] => {
    const ICtexts = HUB_LANGUAGE.itemCounter;
    return [
        {
            id: 'item-counter',
            name: ICtexts.name,
            file: 'counter.js',
            description: ICtexts.description,
            getHandler: () => window.__itemCounter,
            renderSettings: createSettingsDrawer((content) => {
                const handler = window.__itemCounter;
                if (!handler) return;

                const currentDep = getCurrentDep();
                const settings = handler.getSettings();
                const currentCount = handler.getCount();

                const configRate = DEPARTMENT_CONFIG[currentDep] ? DEPARTMENT_CONFIG[currentDep].targetRate : 47;
                const configDoubleCount = DEPARTMENT_CONFIG[currentDep] ? DEPARTMENT_CONFIG[currentDep].doubleCountMode : false;
                const configClickCount = DEPARTMENT_CONFIG[currentDep] ? DEPARTMENT_CONFIG[currentDep].clickCount : false;
                const configSummaryPreventNums = DEPARTMENT_CONFIG[currentDep] ? DEPARTMENT_CONFIG[currentDep].summaryPreventNums : false;

                const targetRate = settings.targetRate !== undefined ? settings.targetRate : configRate;
                const clickCount = settings.clickCount !== undefined ? settings.clickCount : false;
                const summaryPreventNums = settings.summaryPreventNums !== undefined ? settings.summaryPreventNums : true;

                const isPS = currentDep === 'PS';
                const isPSCD = currentDep === 'PS(CD)';

                handler.updateSettings({
                    targetRate: targetRate,
                    doubleCountMode: configDoubleCount,
                    clickCount: clickCount,
                    summaryPreventNums: summaryPreventNums,
                    isPS: isPS,
                    isPSCD: isPSCD
                });

                content.innerHTML = `
                    <div class="sh-setting-row" title="${ICtexts.breaksCountTitle}">
                        <span class="sh-emoji">🍴</span>
                        <div class="sh-opt-group">
                            <div class="sh-opt-btn ${settings.lunchBreak === 1 ? 'active' : ''}" data-val="1">1</div>
                            <div class="sh-opt-btn ${settings.lunchBreak === 2 ? 'active' : ''}" data-val="2">2</div>
                            <div class="sh-opt-btn ${settings.lunchBreak === 3 ? 'active' : ''}" data-val="3">3</div>
                            <div class="sh-opt-btn ${settings.lunchBreak === 4 ? 'active' : ''}" data-val="4">4</div>
                        </div>
                        <span class="sh-emoji">✏️</span>
                        <input type="number" id="sh-cfg-count" class="sh-input sh-input-small" min="0" value="${currentCount === 0 ? '' : currentCount}" placeholder="666" />
                    </div>
                    <div class="sh-setting-row" title="${ICtexts.overlOpacityTitle}">
                        <span class="sh-emoji">👻</span>
                        <input type="range" id="sh-cfg-opacity" class="sh-range" min="0" max="1" step="0.05" value="${settings.overlayOpacity}" />
                    </div>
                    <div class="sh-setting-row" title="${ICtexts.targetRateTitle}">
                        <span class="sh-emoji">🎯</span>
                        <input type="number" id="sh-cfg-target" class="sh-input sh-flex-1" min="0" value="${targetRate}" placeholder="${ICtexts.targetRatePlaceholder}" />
                    </div>
                    <div class="sh-setting-row sh-mt-8 sh-space-between" title="${ICtexts.customTimeTitle}" style="margin-bottom: 0;">
                        <div class="sh-flex-center-gap">
                            <span class="sh-emoji">⏱️</span>
                            <input type="text" id="sh-cfg-start-time" class="sh-input sh-time-input-small" value="${settings.customStartTime || ''}" placeholder="14:30" maxlength="5" />
                        </div>
                        <div class="sh-flex-gap">
                            <button id="sh-btn-start-now" class="sh-time-btn">${ICtexts.nowTimeBtn}</button>
                            <button id="sh-btn-start-reset" class="sh-time-btn">${ICtexts.resetTimeBtn}</button>
                        </div>
                    </div>

                    ${configClickCount ? `
                    <div class="sh-setting-row sh-space-between" title="${ICtexts.autoConfirmationTitle}">
                        <span style="font-size: 12px; color: #3c4043; font-weight: 500;">${ICtexts.autoConfirmationToggleText}</span>
                        <label class="sh-switch">
                            <input type="checkbox" id="sh-cfg-count-click" ${clickCount ? 'checked' : ''}>
                            <span class="sh-slider"></span>
                        </label>
                    </div>
                    ` : ''}

                    ${configSummaryPreventNums ? `
                    <div class="sh-setting-row sh-space-between" title="${ICtexts.scannerAllowConfirmationTitle}">
                        <span style="font-size: 12px; color: #3c4043; font-weight: 500;">${ICtexts.scannerAllowConfirmationToggleText}</span>
                        <label class="sh-switch">
                            <input type="checkbox" id="sh-cfg-summary-prevent-nums" ${summaryPreventNums ? 'checked' : ''}>
                            <span class="sh-slider"></span>
                        </label>
                    </div>
                    ` : ''}
                `;

                const countClickToggle = content.querySelector('#sh-cfg-count-click') as HTMLInputElement;
                if (countClickToggle) {
                    countClickToggle.addEventListener('change', (e: Event) => {
                        const target = e.target as HTMLInputElement;
                        handler.updateSettings({ clickCount: target.checked });
                    });
                }

                const preventNumsToggle = content.querySelector('#sh-cfg-summary-prevent-nums') as HTMLInputElement;
                if (preventNumsToggle) {
                    preventNumsToggle.addEventListener('change', (e: Event) => {
                        const target = e.target as HTMLInputElement;
                        handler.updateSettings({ summaryPreventNums : target.checked });
                    });
                }

                // ... Keep all the other existing event listeners (lunchBreak, counts, opacity, targetRate, timeInputs) below this ...
                content.querySelectorAll('.sh-opt-btn').forEach(btn => {
                    btn.addEventListener('click', (e: Event) => {
                        const target = e.target as HTMLElement;
                        content.querySelectorAll('.sh-opt-btn').forEach(b => b.classList.remove('active'));
                        target.classList.add('active');
                        const val = parseInt(target.getAttribute('data-val') || '1', 10);
                        handler.updateSettings({ lunchBreak: val });
                    });
                });

                const countInput = content.querySelector('#sh-cfg-count') as HTMLInputElement;
                if (countInput) {
                    countInput.addEventListener('input', (e: Event) => {
                        const target = e.target as HTMLInputElement;
                        let val = parseInt(target.value, 10);
                        if (isNaN(val)) val = 0;
                        if (val < 0) {
                            val = 0;
                            target.value = '0';
                        }
                        handler.setCount(val);
                    });
                }

                const opacityInput = content.querySelector('#sh-cfg-opacity') as HTMLInputElement;
                if (opacityInput) {
                    opacityInput.addEventListener('input', (e: Event) => {
                        const target = e.target as HTMLInputElement;
                        const val = parseFloat(target.value);
                        handler.updateSettings({ overlayOpacity: val });
                    });
                }

                const targetInput = content.querySelector('#sh-cfg-target') as HTMLInputElement;
                if (targetInput) {
                    targetInput.addEventListener('input', (e: Event) => {
                        const target = e.target as HTMLInputElement;
                        let val = parseFloat(target.value);
                        if (isNaN(val) || val < 0) val = 0;
                        handler.updateSettings({ targetRate: val });
                    });
                }

                const timeInput = content.querySelector('#sh-cfg-start-time') as HTMLInputElement;
                const btnNow = content.querySelector('#sh-btn-start-now') as HTMLButtonElement;
                const btnReset = content.querySelector('#sh-btn-start-reset') as HTMLButtonElement;

                if (timeInput && btnNow && btnReset) {
                    timeInput.addEventListener('input', (e: Event) => {
                        const target = e.target as HTMLInputElement;
                        const inputEvent = e as InputEvent;
                        const digits = target.value.replace(/\D/g, '').split('');
                        let out = '';

                        if (digits.length > 0) {
                            const d = digits.shift()!;
                            if (d >= '3') out += '0' + d;
                            else out += d;
                        }
                        if (digits.length > 0 && out.length === 1) {
                            const d = digits.shift()!;
                            if (out[0] === '2' && d >= '4') {
                                out = '0' + out[0];
                                digits.unshift(d);
                            } else {
                                out += d;
                            }
                        }
                        if (out.length === 2) {
                            if (digits.length > 0 || inputEvent.inputType !== 'deleteContentBackward' || target.value.endsWith(':')) {
                                out += ':';
                            }
                        }
                        if (digits.length > 0) {
                            const d = digits.shift()!;
                            if (d >= '6') out += '0' + d;
                            else out += d;
                        }
                        if (digits.length > 0 && out.length === 4) {
                            const d = digits.shift()!;
                            out += d;
                        }

                        target.value = out;

                        if (out.length === 5 && out.match(/^\d{2}:\d{2}$/)) {
                            handler.updateSettings({ customStartTime: out });
                        } else if (out === '') {
                            handler.updateSettings({ customStartTime: null });
                        }
                    });

                    btnNow.addEventListener('click', () => {
                        const now = new Date();
                        const hh = String(now.getHours()).padStart(2, '0');
                        const mm = String(now.getMinutes()).padStart(2, '0');
                        const timeStr = `${hh}:${mm}`;
                        timeInput.value = timeStr;
                        handler.updateSettings({ customStartTime: timeStr });
                    });

                    btnReset.addEventListener('click', () => {
                        timeInput.value = '';
                        handler.updateSettings({ customStartTime: null });
                    });
                }
            })
        },
        {
            id: 'off-task',
            name: HUB_LANGUAGE.offTask.name,
            file: 'off_task.js',
            description: HUB_LANGUAGE.offTask.description,
            excludeDeps: ["PS", "PS(CD)"],
            getHandler: () => window.__offTask
        },
        {
            id: 'binds',
            name: HUB_LANGUAGE.binds.name,
            file: 'binds.js',
            description: HUB_LANGUAGE.binds.description,
            excludeDeps: ["PS", "CD", "PS(CD)"],
            getHandler: () => window.__binds,
            renderSettings: createSettingsDrawer((content, signal) => {
                const handler = window.__binds as BindsHandler;
                if (!handler) return;

                let tempShortcuts = JSON.parse(JSON.stringify(handler.getShortcuts()));

                const renderUI = () => {
                    const keys = Object.keys(tempShortcuts);
                    const recordingKey = handler.getRecordingKey();

                    const listItems = keys.length > 0
                        ? keys.map(key => {
                            const sequenceLabels = tempShortcuts[key];
                            const isRecording = recordingKey === key;

                            const wordsHtml = sequenceLabels.map((val: string, idx: number) => {
                                const displayVal = val.split(/\s+/).slice(0, 2).join(' ');
                                return `<span class="sh-bind-del-word" data-key="${key}" data-idx="${idx}" title="${HUB_LANGUAGE.binds.deleteBtnTitle}: ${val}">${displayVal}</span>`;
                            }).join(' <span class="sh-arrow">➔</span> ');

                            const actionContent = sequenceLabels.length > 0
                                ? wordsHtml
                                : (isRecording ? `<i>${HUB_LANGUAGE.binds.recordingInProgressText}</i>` : '');

                            const keyClasses = isRecording ? 'sh-bind-key sh-recording' : 'sh-bind-key';

                            return `
                                <div class="sh-bind-row">
                                    <div class="${keyClasses}" data-key="${key}" title="${HUB_LANGUAGE.binds.recordBtnTitle}">${key}</div>
                                    <div class="sh-bind-action">${actionContent}</div>
                                </div>
                            `;
                        }).join('')
                        : `<div style="text-align:center; padding: 10px; font-size: 11px; color:#9aa0a6;">${HUB_LANGUAGE.binds.noBindsText}</div>`;

                    content.innerHTML = `<div class="sh-bind-list">${listItems}</div>`;

                    content.querySelectorAll('.sh-bind-key').forEach(btn => {
                        btn.addEventListener('click', (e) => {
                            const target = e.target as HTMLElement;
                            const key = target.getAttribute('data-key');
                            if (!key) return;
                            if (handler.getRecordingKey() === key) {
                                handler.stopRecording();
                            } else {
                                handler.startRecording(key);
                            }
                        });
                    });

                    content.querySelectorAll('.sh-bind-del-word').forEach(wordEl => {
                        wordEl.addEventListener('click', (e) => {
                            const target = e.target as HTMLElement;
                            const key = target.getAttribute('data-key');
                            const idxStr = target.getAttribute('data-idx');

                            if (key && idxStr !== null && !recordingKey) {
                                const idx = parseInt(idxStr, 10);
                                tempShortcuts[key].splice(idx, 1);
                                handler.updateShortcuts(tempShortcuts);
                                renderUI();
                            }
                        });
                    });
                };

                window.addEventListener('sh-binds-update', () => {
                    tempShortcuts = JSON.parse(JSON.stringify(handler.getShortcuts()));
                    renderUI();
                }, { signal });

                renderUI();
            })
        },
        {
            id: 'auto-lpn',
            name: HUB_LANGUAGE.autoLpn.name,
            file: 'auto_lpn.js',
            description: HUB_LANGUAGE.autoLpn.description,
            excludeDeps: ['CD', 'REFURB', 'WHD', "PS", "PS(CD)"],
            getHandler: () => window.__autoLpn
        },
        {
            id: 'refurb-lpn',
            name: HUB_LANGUAGE.refurbLpn.name,
            file: 'auto_lpn_refurb.js',
            description: HUB_LANGUAGE.refurbLpn.description,
            excludeDeps: ['CD', 'CRET', 'FAST', 'UG', "PS", "PS(CD)"],
            getHandler: () => window.__refurbLpn
        },
        {
            id: 'clear-session',
            name: HUB_LANGUAGE.clearSession.name,
            file: 'clear_session.js',
            description: HUB_LANGUAGE.clearSession.description,
            excludeDeps: ['CD', "PS", "PS(CD)"],
            getHandler: () => window.__clearSession
        },
        {
            id: 'gravis',
            name: HUB_LANGUAGE.gravis.name,
            file: 'gravis.js',
            description: HUB_LANGUAGE.gravis.description,
            excludeDeps: ['CD', 'REFURB', 'WHD', "PS", "PS(CD)"],
            getHandler: () => window.__gravis
        }
    ];
};




