import {
  Directive,
  EventEmitter,
  HostBinding,
  HostListener,
  Output,
} from '@angular/core';
import { FileHandle } from '../model/FileHandle.model';

@Directive({
  selector: '[appDrag]',
})
export class Drag {
  constructor() {}
  @Output() filesDropped = new EventEmitter<FileHandle[]>();
  @HostBinding('style.background')
  background = '#fff';
  @HostListener('drop', ['$event'])
  public onDrop(evt: DragEvent) {
    evt.preventDefault();
    evt.stopPropagation();
    this.background = '#fff';
    const files = evt.dataTransfer?.files;

    if (files) {
      const fileHandles: FileHandle[] = [];

      for (let i = 0; i < files.length; i++) {
        const file = files.item(i);

        if (file) {
          const url = URL.createObjectURL(file);

          fileHandles.push({
            file: file,
            url: url,
          });
        }
      }

      this.filesDropped.emit(fileHandles);
    }
  }
  @HostListener('dragleave', ['$event'])
  public onDragLeave(evt: DragEvent) {
    evt.preventDefault();
    evt.stopPropagation();
    this.background = '#eee';
  }
  @HostListener('dragover', ['$event'])
  public onDragOver(evt: DragEvent) {
    evt.preventDefault();
    evt.stopPropagation();
    this.background = '#eee';
  }
}
