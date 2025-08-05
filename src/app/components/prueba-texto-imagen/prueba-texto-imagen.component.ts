import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ValidatorsService } from '../validator/validators.service';
import { QuillEditorComponent } from 'ngx-quill';

@Component({
  selector: 'app-prueba-texto-imagen',
  standalone: true,
  imports: [QuillEditorComponent, FormsModule, ReactiveFormsModule],
  templateUrl: './prueba-texto-imagen.component.html',
  styleUrl: './prueba-texto-imagen.component.css'
})
export class PruebaTextoImagenComponent {
  form: FormGroup;

  constructor(protected readonly validatorsService: ValidatorsService) {
    this.form = new FormGroup({
      contenido: new FormControl('', [
        Validators.required,
      ])
    });
    console.log(this.form.get('contenido')?.value);
  }

  ngOnInit() {}
}
