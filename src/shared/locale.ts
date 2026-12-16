import { InitializationToast } from "./dom";

export interface HubLocale {
    hubInitToast: InitializationToast;
    hubSettings: {
        toggleAllTitle: string,
        settingsTitle: string,
        panelOpacity: string,
        panelSettings: string
    },
    advSettings: string,
    itemCounter: {
        name: string,
        description: string,
        breaksCountTitle: string,
        overlOpacityTitle: string,
        targetRateTitle: string,
        targetRatePlaceholder: string,
        customTimeTitle: string,
        nowTimeBtn: string,
        resetTimeBtn: string,
        autoConfirmationToggleText: string,
        autoConfirmationTitle: string,
        scannerAllowConfirmationToggleText: string,
        scannerAllowConfirmationTitle: string
    },
    offTask: {
        name: string, 
        description: string,
        initToast: InitializationToast,
        inputTotePlaceholder: string,
        inputTimePlaceholder: string
    },
    binds: {
        name: string, 
        description: string,
        deleteBtnTitle: string,
        recordBtnTitle: string,
        noBindsText: string,
        recordingInProgressText: string
    },
    autoLpn: {
        name: string,
        description: string
    },
    refurbLpn: {
        name: string,
        description: string
    },
    clearSession: {
        name: string,
        description: string
    },
    gravis: {
        name: string,
        description: string
    }
}

export interface HubGravisLocale {
    initializationToast: InitializationToast;
    repeatInitializationToast: InitializationToast;
}

export const UA_LOCALE: HubLocale = {
    hubInitToast: {
        scriptName: "Скрипт успішно запущений", 
        message: "Відкрити панель: <b>Ctrl + F1</b> або нажміть на закладку ще раз",
    },
    hubSettings: {
        panelSettings: "Налаштування панелі",
        toggleAllTitle: "Ввімкнути/Вимкнути всі скрипти",
        settingsTitle: "Налаштування",
        panelOpacity: "Прозорість панелі",   
    },
    advSettings: "Налаштування",
    itemCounter: {
        name: "Рахувальник",
        description: "Показує кількість спроцесованих пачок/рейт та вільний час допоки рейт не впаде до 100%;<br> можете сховати з екрану за допомогою F10. Не забудьте виставити перерву(1, 2, 3, 4)",
        breaksCountTitle: "Перерви і кількість пачок",
        overlOpacityTitle: "Прозорість рахувальника",
        targetRateTitle: "Введіть ціль/норму для вашого процесу",
        targetRatePlaceholder: "Необхідна норма",
        customTimeTitle: "Власний час початку зміни" ,
        nowTimeBtn: "Зараз",
        resetTimeBtn: "Скинути",
        autoConfirmationToggleText: "Пропустити повідомлення про прибиття",
        autoConfirmationTitle: "Автоматично пропускає повідомлення про прибиття до тота",
        scannerAllowConfirmationToggleText: "Дозволити підтвердження сканером",
        scannerAllowConfirmationTitle: "Сканування сканером більше не вмикає вибір попередніх ушкоджень, а пітдверджує та переходить до прибиття до тота"
    },
    offTask: {
        name: "Авто-Прибиття", 
        description: "Прибиває до тота через вказаний період часу в хвилинах (1; 1.5; 1:30)<br>Натисніть Alt + O, щоб розпочати.",
        initToast: {
            scriptName: "Тот " , 
            message: " хв до прибиття",
        },
        inputTotePlaceholder: "Відскануйте тот",
        inputTimePlaceholder: "Впишіть к-сть хв до прибиття"
    },
    binds: {
        name: "Бінди", 
        description: "Натисніть на F-кнопку в налаштуваннях для початку та зупинки запису(альтернативно F9 і F1-F7 та для закінчення запису натисність знову ту саму F-кнопку) або на слово, щоб видалити його.<br>Натисніть на записану F1-F7 для автоматичної відповіді на питання про пошкодження",
        deleteBtnTitle: "Видалити",
        recordBtnTitle: "Запис / Зупинка",
        noBindsText: "Наразі немає жодного бінда.",
        recordingInProgressText: "Запис..."
    },
    autoLpn: {
        name: "Авто-LPN",
        description: "Автоматично відкриває 'перепризначити LPN' при скануванні в полі для прибиття до тота LPN або будь-чого іншого, окрім  самого тота"
    },
    refurbLpn: {
        name: "Авто-LPN",
        description: "Автоматично заповнює стару LPN. Нажміть кнопку перепризначення або проскануйте нову LPN"
    },
    clearSession: {
        name: "Авто-скасуй",
        description: "Автоматично скасовує сесію при натисненні `us` на клавіатурі."
    },
    gravis: {
        name: "Gravis",
        description: "Якщо штрих-код товару доступний в Gravis автоматично вставляє його у відповідне поле при натисненні F8 або при скануванні тієї самої LPN. При відкритті вкладки з Gravis активуйте скрипт в ній також."
    }
};

export const PL_LOCALE: HubLocale = {
    hubInitToast: {
        scriptName: "Skrypt został uruchomiony pomyślnie", 
        message: "Otwórz panel: <b>Ctrl + F1</b> lub kliknij zakładkę ponownie",
    },
    hubSettings: {
        panelSettings: "Ustawienia panelu",
        toggleAllTitle: "Przełącznik wszystkich skryptów",
        settingsTitle: "Ustawienia",
        panelOpacity: "Nieprzezroczystość panelu",   
    },
    advSettings: "Ustawienia",
    itemCounter: {
        name: "Licznik",
        description: "Pokazuje liczbę przetworzonych paczek/wydainość oraz czas, po którym rate spadnie do 100%;<br> można ukryć na ekranie za pomocą F10. Nie zapomnij ustawić przerwy(1, 2, 3, 4)",
        breaksCountTitle: "Przerwy i ilość paczek",
        overlOpacityTitle: "Nieprzezroczystość licznika",
        targetRateTitle: "Wprowadź cel/normę dla swojego procesu",
        targetRatePlaceholder: "Wymagana norma",
        customTimeTitle: "Własna godzina rozpoczęcia zmiany" ,
        nowTimeBtn: "Teraz",
        resetTimeBtn: "Zresetować",
        autoConfirmationToggleText: "",
        autoConfirmationTitle: "",
        scannerAllowConfirmationToggleText: "Zezwalaj na potwierdzanie skanerem",
        scannerAllowConfirmationTitle: "Skanowanie skanerem nie włącza już wyboru wcześniejszych uszkodzeń, lecz potwierdza i przechodzi do przybycia do tota."
    },
    offTask: {
        name: "Auto-przybycie", 
        description: "Przybija do tota po wskazanym czasie w minutach (1; 1.5; 1:30).<br>Naciśnij Alt + O, aby rozpocząć.",
        initToast: {
            scriptName: "Tot " , 
            message: " min do przybycia",
        },
        inputTotePlaceholder: "Zeskanuj tot",
        inputTimePlaceholder: "Wprowadź csaz to przybycia"
    },
    binds: {
        name: "Bindy", 
        description: "Kliknij klawisz funkcyjny (F1–F7) w ustawieniach, aby rozpocząć lub zatrzymać nagrywanie (alternatywnie naciśnij F9 i F1–F7, a aby zakończyć nagrywanie, naciśnij ponownie ten sam klawisz F) lub kliknij słowo, aby je usunąć.<br>Naciśnij przypisany klawisz F1–F7, aby automatycznie odpowiedzieć na pytania o uszkodzenia.",
        deleteBtnTitle: "Usunąć",
        recordBtnTitle: "Nagrywanie / Zatrzymanie",
        noBindsText: "Brak bindów",
        recordingInProgressText: "Nagrywanie..."
    },
    autoLpn: {
        name: "Auto-LPN",
        description: "Otwiera menu przypisania nowego LPN po zeskanowaniu w polu przybycia do tota numeru LPN lub czegokolwiek innego niż sam tot"
    },
    refurbLpn: {
        name: "Auto-LPN",
        description: "Automatycznie wpisuje stary LPN przy otwieraniu menu przypisania nowego LPN.<br>Otwiera menu przypisania nowego LPN po zeskanowaniu nowego LPN."
    },
    clearSession: {
        name: "Auto-Usuń",
        description: "Narzędzie szybkiego usuwania sesje, naciśnij `us`"
    },
    gravis: {
        name: "Gravis",
        description: "Otwiera Gravis, uruchom skrypt również tam. Znajduje właściwy kod kreskowy bez ręcznego szukania towaru — zeskanuj bieżący LPN w polu kodu kreskowego lub naciśnij F8."
    }
};

export const UA_GRAVIS_LOCALE: HubGravisLocale = {
    initializationToast: {
        scriptName: "Gravis Automation", 
        message: "Скрипт вже був запущений",
    },
    repeatInitializationToast: {
        scriptName: "Gravis Automation", 
        message: "v1.0.5 Успішно запущений",
    },
};

export const PL_GRAVIS_LOCALE: HubGravisLocale = {
    initializationToast: {
        scriptName: "Gravis Automation", 
        message: "Skrypt yuż został uruchomiony",
    },
    repeatInitializationToast: {
        scriptName: "Gravis Automation", 
        message: "v1.0.5 został uruchomiony pomyślnie",
    },
};

export const HUB_LANGUAGE: HubLocale = window.__SH_LANGUAGE === "PL" ? PL_LOCALE: UA_LOCALE;
export const HUB_GRAVIS_LANGUAGE: HubGravisLocale = window.__SH_LANGUAGE === "PL" ? PL_GRAVIS_LOCALE: UA_GRAVIS_LOCALE;
