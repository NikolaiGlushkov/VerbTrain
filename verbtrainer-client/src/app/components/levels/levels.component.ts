import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ProgressService } from '../../services/progress.service';
import { LocalizationService } from '../../services/localization.service';
import { ILevel } from '../../models/level.model';

@Component({
  selector: 'app-levels',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './levels.component.html',
  styleUrls: ['./levels.component.css']
})
export class LevelsComponent {
  private progressService = inject(ProgressService);
  private router = inject(Router);

  // 20.11 get all available levels from progressService
  protected levels: ILevel[] = this.progressService.getLevelsForMenu();
  protected loc = inject(LocalizationService);

  // check level accessibility through the service
  protected isLocked(levelId: number): boolean {
    return !this.progressService.isLevelUnlockedInMenu(levelId);
  }

  protected onSelectLevel(levelId: number): void {
    if (!this.isLocked(levelId)) {
      // temporart hardcode 'en'
      this.router.navigate(['/trainer', 'en', levelId]);
    }
  }
}