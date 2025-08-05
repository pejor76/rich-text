import { Component } from '@angular/core';

@Component({
  selector: 'app-prueba-texto',
  standalone: true,
  imports: [],
  templateUrl: './prueba-texto.component.html',
  styleUrl: './prueba-texto.component.css',
})
export class PruebaTextoComponent {
  text: string =
    '[{"insert":"A "},{"attributes":{"bold":true},"insert":"robot "},{"insert":"who has developed "},{"attributes":{"italic":true},"insert":"sentience"},{"insert":", and is the only "},{"attributes":{"italic":true,"bold":true},"insert":"robot "},{"insert":"of his kind shown to be still functioning on Earth.\\n"}]';

  ngOnInit() {
    const parsed = JSON.parse(this.text);
    this.text = parsed
      .map((op: any) => {
        let content = op.insert;
        if (op.attributes) {
          if (op.attributes.bold) content = `<b>${content}</b>`;
          if (op.attributes.italic) content = `<i>${content}</i>`;
        }
        return content;
      })
      .join('')
      .replace(/\\n/g, '<br>');

    console.log(this.text);
  }
}
