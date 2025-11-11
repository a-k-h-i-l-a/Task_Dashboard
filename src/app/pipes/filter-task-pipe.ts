import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filterTask',
  standalone: true,
})
export class FilterTaskPipe implements PipeTransform {
  transform(tasks: any[] | null, search: string): any[] {
    if (!tasks) return [];  
    if (!search) return tasks;

    search = search.toLowerCase();
    return tasks.filter(task =>
      task.title.toLowerCase().includes(search)
    );
  }
}
