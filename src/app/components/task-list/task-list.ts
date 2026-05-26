import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../app';

@Component({
  selector: 'app-task-list',
  imports: [CommonModule],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskList {

  @Input() tasks: Task[] = [];

  @Output() toggle = new EventEmitter<Task>();

  @Output() delete = new EventEmitter<number>();

}