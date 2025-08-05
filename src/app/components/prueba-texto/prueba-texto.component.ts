import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { QuillEditorComponent } from 'ngx-quill';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ValidatorsService } from '../validator/validators.service';

@Component({
  selector: 'app-prueba-texto',
  standalone: true,
  imports: [QuillEditorComponent, FormsModule, ReactiveFormsModule],
  templateUrl: './prueba-texto.component.html',
  styleUrl: './prueba-texto.component.css',
})
export class PruebaTextoComponent {
  quillModules = {
    toolbar: [
      ['bold', 'italic', 'underline'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      [{ header: [1, 2, 3, false] }],
      ['link', 'image'],
      ['clean'],
    ],
  };
  contenido: string = '';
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

  mostrar() {
    console.log(this.contenido);
    const div = document.createElement('div');
    div.innerHTML = this.contenido;

    console.log(this.form.get('contenido')?.value);
  }
}
