import { Component, computed, input, output } from '@angular/core';

@Component({
  selector: 'app-pagination',
  imports: [],
  templateUrl: './pagination.html',
  styleUrl: './pagination.scss',
})
export class Pagination {
  public page=input.required<number>()
  public pageSize=input.required<number>()
  public totalItems=input.required<number>()
  public pageChange=output<number>(); 
  public totalPages=computed(()=>Math.ceil(this.totalItems()/this.pageSize()))
  public firstPage=computed(()=>this.page()===1)
  public lastPage= computed(()=>this.page()===this.totalPages())
  public previous():void{
    if(!this.firstPage()){
      this.pageChange.emit(this.page()-1)
    }
  }
  public next():void{
    if(!this.lastPage()){
      this.pageChange.emit(this.page()+1)
    }
  }



}
