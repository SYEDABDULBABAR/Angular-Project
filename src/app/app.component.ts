import { Component } from '@angular/core';
interface Task {
title: string;
completed: boolean;
}
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponentComponent {
  title = 'MyClassicApp';
newTask: string ="";
tasks: Task[] = [];
addTask() {
if (this.newTask.trim() !== '') {
this.tasks.push({ title: this.newTask, completed: false });
this.newTask = '';
}
}
deleteTask(index: number) {
this.tasks.splice(index, 1);
}
toggleTask(index: number) {
this.tasks[index].completed = !this.tasks[index].completed;
}
}