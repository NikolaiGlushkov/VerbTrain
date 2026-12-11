import { LanguageLevel } from './language-level.enum';

export interface ILevel {
  id: number;
  name: string;
  value: LanguageLevel;
  hasContent: boolean;
}