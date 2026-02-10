import { Component, Input, OnInit } from '@angular/core';
import { ITodos } from '../../models/todos';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { TodoFormComponent } from '../todo-form/todo-form.component';
import { TodoService } from '../../services/todo.service';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
@Input() todoInfo!: ITodos[]
todoArr = this.todoInfo
isDialogOpen :boolean= false
  constructor(private _matDailog : MatDialog,
    private _todoServ : TodoService,
    private _snackbar: SnackbarService
  ) {}

  ngOnInit(): void {
   this.creatTodo()

  }

    creatTodo(){
       this._todoServ.newTodoObs$.subscribe(data=>{
            this.todoInfo.unshift(data)
            this._snackbar.openSnackbar(`The TOdoItem with id ${data.todoId} created Successfuly`)

    })
    }
  onOpenForm(){
  let matConfig = new MatDialogConfig;
  matConfig.width= '500px',
  matConfig.disableClose= true
    this._matDailog.open(TodoFormComponent, matConfig).afterClosed()
    
  }
 onOpenDailog(){
 let matConfig = new MatDialogConfig;
  matConfig.width= '500px',
  matConfig.disableClose= true
    this._matDailog.open(TodoFormComponent, matConfig).afterClosed()
    
  }

  onEdit(todo : ITodos){
    this._todoServ.setEditTodo(todo)
this.onOpenDailog()
  }


onRemove(todoId: string){
     let matConfig = new MatDialogConfig;
  matConfig.width= '500px',
  matConfig.disableClose= true
    this._matDailog.open(GetConfirmComponent, matConfig).afterClosed()
    .subscribe(res=>{
      if(res){
        this._todoServ.removeTodo(todoId)
        .subscribe({
          next: res=>{
            this._todoServ.setRemoveTOdo(todoId)
          },
          error: err=>{
            console.log(err);
          }
        })
      }
    })
}
removeAll(){
 this._todoServ.allRemoveItem()
 .subscribe(()=>{
   this._todoServ.setRemoveAll()   
   this._snackbar.openSnackbar('All todos removed Successfully')
 })
}
trackById(index: number , todo : ITodos ){
  return todo.todoId
}
}
