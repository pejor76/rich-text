import { Component } from '@angular/core';
import {
  FormArray,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ValidatorsService } from '../validator/validators.service';
import { QuillEditorComponent } from 'ngx-quill';
import { FileInputFormComponent } from '../file-input-form/file-input-form.component';
import { CdkDragDrop, DragDropModule } from '@angular/cdk/drag-drop';
import { MatIcon } from '@angular/material/icon';
import {
  Editor,
  Toolbar,
  NgxEditorMenuComponent,
  NgxEditorComponent,
} from 'ngx-editor';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-prueba-texto-imagen',
  standalone: true,
  imports: [
    QuillEditorComponent,
    FormsModule,
    ReactiveFormsModule,
    FileInputFormComponent,
    DragDropModule,
    MatIcon,
    NgxEditorMenuComponent,
    NgxEditorComponent,
  ],
  templateUrl: './prueba-texto-imagen.component.html',
  styleUrl: './prueba-texto-imagen.component.css',
})
export class PruebaTextoImagenComponent {
  form: FormGroup;
  editor: Editor[] = [];
  toolbar: Toolbar = [
    ['bold', 'italic', 'underline'],
    ['ordered_list', 'bullet_list'],
    ['align_left', 'align_center', 'align_right', 'align_justify'],
    ['text_color', 'background_color'],
    ['link'],
    ['undo', 'redo']
  ];

  constructor(protected readonly validatorsService: ValidatorsService, private sanitizer: DomSanitizer) {
    this.form = new FormGroup({
      content: new FormArray([]),
    });
  }

  ngOnInit() {
    this.editor.push(new Editor());
    this.addText();
  }

  addText() {
    const content = this.form.get('content') as FormArray;

    content.push(
      new FormGroup({
        text: new FormControl('', [
          Validators.required,
          this.validatorsService.xss,
        ]),
      })
    );
    this.editor.push(new Editor());
  }

  addImage() {
    const content = this.form.get('content') as FormArray;

    content.push(
      new FormGroup(
        {
          file: new FormControl(null, []),
          url: new FormControl('', [Validators.required]),
        },
        { validators: this.validatorsService.requireCoverImageValidator() }
      )
    );
    this.editor.push(new Editor());
  }

  showInfo() {
    console.log(this.form.get('content')?.value);
  }

  removeLast() {
    const content = this.form.get('content') as FormArray;
    if (content.length > 0) {
      const lastElement = content.at(content.length - 1);
      content.removeAt(content.length - 1);
      this.editor.pop();
    }
  }

  getFormControl(index: number, controlName: string): FormControl {
    const content = this.form.get('content') as FormArray;
    return content.at(index).get(controlName) as FormControl;
  }

  getFormGroup(index: number): FormGroup {
    const content = this.form.get('content') as FormArray;
    return content.at(index) as FormGroup;
  }

  getTextSanitized(index: number): SafeHtml {
    const control = this.getFormControl(index, 'text');
    const htmlSnippet = control ? control.value : '';
    const trustedHtml = this.sanitizer.bypassSecurityTrustHtml(htmlSnippet);

    return trustedHtml;
  }

  drop(event: CdkDragDrop<string[]>) {
    const itineraryArray = this.form.get('content') as FormArray;
    // Intercambia los elementos en contentType

    // Intercambia los elementos en el FormArray
    const previousIndex = event.previousIndex;
    const currentIndex = event.currentIndex;

    const item = itineraryArray.at(previousIndex);
    itineraryArray.removeAt(previousIndex);
    itineraryArray.insert(currentIndex, item);
  }
}
