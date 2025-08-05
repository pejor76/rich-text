import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PruebaTextoComponent } from "./components/prueba-texto/prueba-texto.component";

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [RouterOutlet, PruebaTextoComponent],
    templateUrl: './app.component.html',
    styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'rich-text';
}
