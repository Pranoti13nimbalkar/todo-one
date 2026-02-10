import { Component, OnInit } from '@angular/core';
import { ITodos } from '../../models/todos';
import { TodoService } from '../../services/todo.service';
import { MatDialogRef } from '@angular/material/dialog';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss'],
  
})
export class TodoDashboardComponent implements OnInit {
 todoArr: ITodos[]=[]
  constructor(private _todoServ: TodoService,
    private _snackbar: SnackbarService
  
  ) { }

  ngOnInit(): void {
    this.getTodo()
    this.onUpdatedTodo()
    this.removeTodo()
    this.removeAllTodo()
  }

  getTodo(){
   this._todoServ.fetchAllTodo().subscribe({
    next : data=>{
      this.todoArr = data
      this._todoServ.setEditTodo(null as any)
      this._snackbar.openSnackbar(`The TodoItem with id${data} Fetch Successfuly`)
    },
    error : err=>{
      console.log(err);
    }
   }

   )
  }
  
  onUpdatedTodo(){
    this._todoServ.updateTodoObs$.subscribe(UpdateTodo=>{
      
      let getIndex = this.todoArr.findIndex(uTodo=> uTodo.todoId === UpdateTodo.todoId)
      this.todoArr[getIndex]=UpdateTodo
      
     this._snackbar.openSnackbar(`The TodoItem with id${UpdateTodo.todoId} Updated Successfuly`)

     
    })
  }

  removeTodo(){
    this._todoServ.removeTodoObs$.subscribe(removeId=>{
      let getIndex = this.todoArr.findIndex(todoId=> todoId.todoId === removeId )
      this.todoArr.splice(getIndex,1)
       this._snackbar.openSnackbar(`The TodoItem with id${removeId} Removed Successfuly`)
    })
  }

removeAllTodo(){
  this._todoServ.removeAllObs$
  .subscribe(()=>{
    this.todoArr = []   
  })
}

}
