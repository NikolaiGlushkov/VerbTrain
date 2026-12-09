import { Injectable, signal, computed } from '@angular/core';

const TRANSLATIONS: Record<string, Record<string, string>> = {
    ru: {
        // localization of trainer
        check: 'Проверить',
        awesome: 'Отлично!',
        correct_desc: 'Вы ответили правильно.',
        error: 'Ошибка',
        correct_was: 'Правильный ответ',
        continue: 'Дальше',
        level_passed: 'Уровень пройден! ',
        next_unlocked: 'Следующий уровень успешно разблокирован.',
        game_over: 'Игра окончена! ',
        try_again_desc: 'У вас закончились жизни. Попробуйте еще раз.',
        retry: 'Повторить',
        menu: 'В главное меню',
        game_finished: 'Игра пройдена!',
        congratulation: 'Поздравляем! Вы успешно завершили все доступные уровни обучения!',
        custom_level: 'Особый уровень',
        // localization of levels
        select_level: 'Выберите уровень английского',
        level_a1: 'A1 (Начальный)',
        level_a2: 'A2 (Базовый)',
        level_b1: 'B1 (Средний)',
        level_b2: 'B2 (Выше среднего)',
        level_c1: 'C1 (Продвинутый)',
        level_c2: 'C2 (Владение в совершенстве)',
        level_special: 'Специальный'
    },
    en: {
        // localization of trainer
        check: 'Check',
        awesome: 'Awesome!',
        correct_desc: 'Your answer is correct.',
        error: 'Error',
        correct_was: 'Correct answer',
        continue: 'Continue',
        level_passed: 'Level Completed! ',
        next_unlocked: 'The next language level is now unlocked.',
        game_over: 'Game Over! ',
        try_again_desc: 'You have run out of lives. Please try again.',
        retry: 'Try Again',
        menu: 'To the Main Menu',
        game_finished: 'Game Finished!',
        congratulation: 'Congratulations! You have successfully completed all available learning levels!',
        custom_level: 'Custom Level',
        // localization of levels
        select_level: 'Select English level',
        level_a1: 'A1 (Beginner)',
        level_a2: 'A2 (Elementary)',
        level_b1: 'B1 (Intermediate)',
        level_b2: 'B2 (Upper-Intermediate)',
        level_c1: 'C1 (Advanced)',
        level_c2: 'C2 (Proficiency)',
        level_special: 'Special'
    }
}; // as const

@Injectable({
    providedIn: 'root',
})
export class LocalizationService {

    // 8 12 there is no ngOnInit outside of componenets
    constructor() {
        this.initInterfaceLanguage();
    }

    private interfaceLanguage = signal<string>('en'); // temporary
    private readonly translations = computed(() => TRANSLATIONS[this.interfaceLanguage()]);

    // finish up inetrface language auto detection by device-language
    private initInterfaceLanguage(): void {
        const deviceLang = navigator.language.split('-')[0];
        // this.interfaceLanguage = TRANSLATIONS[deviceLang] ? deviceLang : 'ru';
        this.interfaceLanguage.set('ru'); // temporary
    }

    public t(key: string): string {
        //     return TRANSLATIONS[this.interfaceLanguage]?.[key] || key;  
        return this.translations()?.[key] || key;
    }
}