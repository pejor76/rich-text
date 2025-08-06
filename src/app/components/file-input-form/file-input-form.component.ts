import { CommonModule } from '@angular/common';
import { Component, Input, SimpleChanges } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-file-input-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatIconModule, MatButtonModule],
  templateUrl: './file-input-form.component.html',
  styleUrl: './file-input-form.component.scss',
})
export class FileInputFormComponent {
  @Input() form!: FormGroup;
  @Input() formFieldName = 'cover_image';
  @Input() acceptType: 'image' | 'video' | 'icon' = 'image';
  @Input() message: string = 'Arrastra y suelta el archivo aquí o haz clic para seleccionar uno';
  @Input() validationFn: (file: File) => boolean = () => true;

  preview: string = '';

  constructor(protected readonly notificationService: NotificationService) {}

  ngOnInit(): void {
    this.initializePreview();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['form']) {
      this.initializePreview();
    }
  }

  get formGroup(): FormGroup {
    return this.form;
  }

  onFileSelected(event: any): void {
    const input = event.target as HTMLInputElement;

    if (!input.files || input.files.length === 0) return;

    this.handleFile(input.files[0]);
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();

    const files = event.dataTransfer?.files;

    if (!files || files.length === 0) return;

    const file = files[0];

    this.handleFile(file);
  }

  allowDrop(event: DragEvent): void {
    event.preventDefault();
  }

  removeFile(): void {
    this.formGroup.setValue({ file: null, url: null });
    this.preview = '';
    this.formGroup.markAsDirty();
  }

  private initializePreview(): void {
    console.log('Initializing preview for form:', this.formGroup);
    const value = this.formGroup.value;

    this.preview = value?.url || '';
  }

  private generatePreview(file: File): string {
    const reader = new FileReader();

    reader.onload = () => {
      this.preview = reader.result as string;
      this.formGroup.setValue({ file: file, url: this.preview });
    };

    reader.readAsDataURL(file);

    return reader.result as string;
  }

  private handleFile(file: File): void {
    if (!this.validationFn(file)) {
      this.notificationService.showError('Formato de archivo no válido o tamaño excedido.');
      return;
    }

    this.generatePreview(file);
    this.formGroup.markAsDirty();
  }
}
