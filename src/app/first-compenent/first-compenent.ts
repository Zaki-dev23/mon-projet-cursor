import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-first-compenent',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './first-compenent.html',
  styleUrls: ['./first-compenent.css']
})
export class FirstCompenent {
  // name = 'zakaria ait laasri';
  // text = '';

  user = {
    name : "zakaria ait laasri",
    age : "25",
    image : "https://cdn.alweb.com/thumbs/daleelalmanga/article/fit710x532/%D9%88%D9%86-%D8%A8%D9%8A%D8%B3-%D8%A5%D9%86%D9%85%D9%8A.jpg"
  };

  url ='https://cdn.alweb.com/thumbs/daleelalmanga/article/fit710x532/%D9%88%D9%86-%D8%A8%D9%8A%D8%B3-%D8%A5%D9%86%D9%85%D9%8A.jpg';

  display = true 

  toggle() {
    this.display = !this.display;
    return this.display
  }
  newName = ''
  change (){
     this.user.name = this.newName;
  };

  cars = [
    'bmw',
    'mercidice',
    'Ambeginie'
  ]
}
