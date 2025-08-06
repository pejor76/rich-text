import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ValidatorsService } from '../validator/validators.service';
import { QuillEditorComponent } from 'ngx-quill';
import { FileInputFormComponent } from "../file-input-form/file-input-form.component";
import { CdkDragDrop, DragDropModule } from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-prueba-texto-imagen',
  standalone: true,
  imports: [QuillEditorComponent, FormsModule, ReactiveFormsModule, FileInputFormComponent, DragDropModule],
  templateUrl: './prueba-texto-imagen.component.html',
  styleUrl: './prueba-texto-imagen.component.css'
})
export class PruebaTextoImagenComponent {
  form: FormGroup;
  contentType: Number[] = []; // 0: text, 1: image

  constructor(protected readonly validatorsService: ValidatorsService) {
    this.form = new FormGroup({
      contenido: new FormControl('', [
        Validators.required,
      ]),
      content: new FormArray([]),
    });
    console.log(this.form.get('contenido')?.value);
  }

  ngOnInit() {
    this.addText();
  }

  addText() {
    this.contentType.push(0);
    const content = this.form.get('content') as FormArray;

    content.push(
      new FormGroup({
        text: new FormControl('', [Validators.required, this.validatorsService.xss]),
      }));
  }

  addImage() {
    const content = this.form.get('content') as FormArray;

    content.push(
      new FormGroup({
        file: new FormControl(null, []),
        url: new FormControl('', [Validators.required]),
      },
        { validators: this.validatorsService.requireCoverImageValidator() }));
    this.contentType.push(1);

  }

  showInfo() {
    console.log(this.form.get("content")?.value);
  }

  removeLast() {
    const content = this.form.get('content') as FormArray;
    this.contentType.pop();
    if (content.length > 0) {
      content.removeAt(content.length - 1);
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


  drop(event: CdkDragDrop<string[]>) {
    // const itineraryArray = this.form.get('itinerary') as FormArray;
    // // Intercambia los elementos en contentType

    // // Intercambia los elementos en el FormArray
    // const previousIndex = event.previousIndex;
    // const currentIndex = event.currentIndex;
    // const item = itineraryArray.at(previousIndex);
    // itineraryArray.removeAt(previousIndex);
    // itineraryArray.insert(currentIndex, item);

    console.log('Dropped event:', event);
  }
}
