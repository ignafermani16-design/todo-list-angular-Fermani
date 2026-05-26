import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-task-stats',
  imports: [],
  templateUrl: './task-stats.html',
  styleUrl: './task-stats.css'
})
export class TaskStats {

  @Input() total = 0;

  @Input() pending = 0;

  @Input() completed = 0;

}