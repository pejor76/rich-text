import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PruebaTextoComponent } from "./components/prueba-texto/prueba-texto.component";
import { PruebaTextoImagenComponent } from "./components/prueba-texto-imagen/prueba-texto-imagen.component";

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [RouterOutlet, PruebaTextoComponent, PruebaTextoImagenComponent],
    templateUrl: './app.component.html',
    styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'rich-text';
}
