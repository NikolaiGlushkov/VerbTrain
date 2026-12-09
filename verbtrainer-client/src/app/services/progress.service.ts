import { Injectable, signal } from '@angular/core';
import { LanguageLevel } from '../models/language-level.enum';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root'
})
export class ProgressService {
  private readonly USER_ID_KEY = 'user_uuid';
  private readonly LEVEL_KEY = 'max_unlocked_level';

  // 19 11 Единый список уровней (перенесли из levels.component.ts и добавили hasContent)
  // name => nameKey? localization
  private readonly levelsConfig = [
    { id: 1, name: 'level_a1', value: LanguageLevel.A1, hasContent: true },
    { id: 2, name: 'level_a2', value: LanguageLevel.A2, hasContent: true },
    { id: 3, name: 'level_b1', value: LanguageLevel.B1, hasContent: false },
    { id: 4, name: 'level_b2', value: LanguageLevel.B2, hasContent: false },
    { id: 5, name: 'level_c1', value: LanguageLevel.C1, hasContent: false },
    { id: 6, name: 'level_c2', value: LanguageLevel.C2, hasContent: false },
    { id: 7, name: 'level_special', value: LanguageLevel.Special, hasContent: false },
  ];

  // 19 11 2 сущности ниже--аналоги полного свойства в c#
  // Храним максимальный открытый уровень пользователя в меню (по умолчанию 1)
  private _maxUnlockedLevel = signal<number>(1);
  // Публичный сигнал, на который будут подписываться компоненты меню
  // readonly maxUnlockedLevel = computed(() => this.maxUnlockedLevelSignal());
  readonly maxUnlockedLevel = this._maxUnlockedLevel.asReadonly();

  private readonly _userId = signal<string>('');
  readonly userId = this._userId.asReadonly();

  // 08 12 тут констурктор нужен
  constructor() {
    // В будущем здесь будет чтение из Capacitor: Preferences.get({ key: 'user_level' })
    // 19 11 При капаситор можно использовать отделньый метод initProgress(), 
    //  либо вызвать capacitorpreferences здесь, если потребуется асинхронный старт
    this.initStorage();
  }

  // 19 11 Последний доступный уровень с контентом
  get lastLevel(): LanguageLevel | undefined {
    const allLevelsWithContent = this.getLevelsForMenu();
    return allLevelsWithContent[allLevelsWithContent.length - 1]?.value;
  }

  // 19 11 Возвращает активные уровни для главного меню
  getLevelsForMenu() {
    return this.levelsConfig.filter((item) => item.hasContent);
  }

  //Проверяет, разблокирован ли конкретный уровень в меню
  isLevelUnlockedInMenu(level: number): boolean {
    return level <= this._maxUnlockedLevel();
  }

  // Разблокирует следующий уровень в меню, если текущий успешно пройден
  async unlockNextLevel(currentLevel: number): Promise<void> {
    const nextLevel = currentLevel + 1;
    // 18.11 эта проверка нужна, чтобы пользователь мог перепройти уже открытый уровень
    if (currentLevel === this._maxUnlockedLevel()) {
      this._maxUnlockedLevel.set(nextLevel);
      // В будущем здесь будет запись в Capacitor: Preferences.set({ key: 'user_level', value: ... })
      // И отправка пакета (Batching) на бэкенд Minimal API
      await Preferences.set({
        key: this.LEVEL_KEY,
        value: nextLevel.toString(),
      });
    }
  }

  private async initStorage(): Promise<void> {
    // 1. Проверяем или создаем UUID пользователя
    const { value: savedUuid } = await Preferences.get({ key: this.USER_ID_KEY });
    if (savedUuid) {
      this._userId.set(savedUuid);
    } else {
      const newUuid = crypto.randomUUID();
      this._userId.set(newUuid);
      await Preferences.set({ key: this.USER_ID_KEY, value: newUuid });
    }

    // 2. Загружаем сохраненный уровень (привязанный к этому устройству/UUID)
    const { value: savedLevel } = await Preferences.get({ key: this.LEVEL_KEY });
    if (savedLevel) {
      this._maxUnlockedLevel.set(Number(savedLevel) as LanguageLevel);
    }
  }
}