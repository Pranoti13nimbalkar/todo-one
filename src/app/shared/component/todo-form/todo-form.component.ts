import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { ITodos } from '../../models/todos';
import { TodoService } from '../../services/todo.service';
import { SnackbarService } from '../../services/snackbar.service';
import { take } from 'rxjs';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {
  isInEditMode : boolean =false;
  editTOdoId! : string
  todoForm!: FormGroup
  constructor(private _matDailogRef: MatDialogRef<TodoFormComponent>,
    private _todoServ : TodoService,
    private _snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
    this.createForm()
    this.patchData()
  }

  createForm(){
    this.todoForm = new FormGroup({
      todoItem : new FormControl(null, [Validators.required])
    })
  }
patchData(){
  this._todoServ.editTodoObs$
  .pipe(take(1))
  .subscribe(res=>{
    if(res){
      this.isInEditMode = true;
      this.editTOdoId = res.todoId
      this.todoForm.patchValue(res)
    }
  })
}


onUpdate(){
 if(this.todoForm.valid){
  let Updated_obj: ITodos = {...this.todoForm.value, todoId:this.editTOdoId} 
  this._todoServ.updatedTodo(Updated_obj).subscribe({
    next: res=>{
      this.todoForm.reset()
      this.isInEditMode= false
            this._todoServ.setEditTodo(null as any) 
      this._todoServ.setUpdateTodo(res)
      this._matDailogRef.close(true)
      
    }
  })
 }
}

onAddTodo(){
 if(this.todoForm.valid){
   let todoObj: ITodos = this.todoForm.value;
   this._todoServ.createTodo(todoObj).subscribe({
    next: res=>{
     this.todoForm.reset()
        this._todoServ.setNewTodo({...todoObj, todoId: res.name})
        this._matDailogRef.close(true)
        
    }
   })
   
 }



}
 onClose(flag: boolean){
    this._todoServ.setEditTodo(null as any)  
      this._matDailogRef.close(flag)
      
 }

}
