import { Component, OnInit } from '@angular/core';
import { IEnumProduct, Iproduct } from 'src/app/models/product';
import { ProductService } from 'src/app/services/product.service';
import { SnakbarService } from 'src/app/services/snakbar.service';

@Component({
  selector: 'app-prd-list',
  templateUrl: './prd-list.component.html',
  styleUrls: ['./prd-list.component.scss']
})
export class PrdListComponent implements OnInit {

  prddata! : Iproduct[]
  status = IEnumProduct
  constructor(
    private proservice : ProductService,
    private snaklbar : SnakbarService
  ) { }

  ngOnInit(): void {
    this.proservice.getdata().subscribe(res => {
      this.prddata = res
    })
  }

  trafun(ind : number, pro : Iproduct){
    return pro.pId
  }

  onstatuschange(id :string, sta : IEnumProduct){
    this.proservice.CheckstatuseUpdate(id, sta).subscribe(res => {
      this.snaklbar.OpenSnakbar(res)
    })
  }
}
