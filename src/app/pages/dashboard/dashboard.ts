import { Component, OnInit } from '@angular/core';
import { Apiservice } from '../../services/apiservice';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {


  users: any = []

  constructor(private api: Apiservice) { }


  ngOnInit(): void {
    this.getQuotes()
  }

  getQuotes() {
    this.api.getQuotesAPI().subscribe({
      next: (res: any) => {
        console.log(res);
        this.users = res
      },
      error: (err: any) => {
        console.log('Error' + err);

      }
    })
  }

}
