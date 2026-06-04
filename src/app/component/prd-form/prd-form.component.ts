import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Iproduct } from 'src/app/models/product';
import { ProductService } from 'src/app/services/product.service';
import { SnakbarService } from 'src/app/services/snakbar.service';

@Component({
  selector: 'app-prd-form',
  templateUrl: './prd-form.component.html',
  styleUrls: ['./prd-form.component.scss']
})
export class PrdFormComponent implements OnInit {

  @ViewChild('proform') proform!: NgForm
  constructor(
    private proservice: ProductService,
    private snaklbar: SnakbarService
  ) { }

  ngOnInit(): void {
  }

  Addproduct() {
    if (this.proform.valid) {
      let obj: Iproduct = {
        ...this.proform.value, pId: Date.now().toString()
      }

      this.proservice.AddProduct(obj).subscribe(res => {
        this.snaklbar.OpenSnakbar(res.msg)
        this.proform.reset()
      })
    }
  }

}
