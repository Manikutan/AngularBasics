import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  user: any = {
    username: "",
    password: "",
    email: ""
  }
  register() {
    if (this.user.username && this.user.email && this.user.password) {
      alert("Sakksess")
      sessionStorage.setItem('userDetails',JSON.stringify(this.user))

    }
    else {
      alert('ntg')
    }
  }


}
