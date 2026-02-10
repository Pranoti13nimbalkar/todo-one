import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ITodos } from '../models/todos';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  BASE_URL : string = environment.base_url ;
  TODO_URL : string = `${this.BASE_URL}/todos.json`
  constructor(private _http: HttpClient) {}


   private  newtodoSub$ : Subject<ITodos>= new Subject<ITodos>()
   private updatetodoSub$ : Subject<ITodos>= new Subject<ITodos>()
   private removeodoSub$ : Subject<string>= new Subject<string>()
   private  edittodoSub$ : BehaviorSubject<ITodos | null>= new BehaviorSubject<ITodos | null>(null)

  newTodoObs$ : Observable<ITodos> = this.newtodoSub$.asObservable()
  updateTodoObs$ : Observable<ITodos> = this.updatetodoSub$.asObservable()
  removeTodoObs$ : Observable<string> = this.removeodoSub$.asObservable()
  editTodoObs$ : Observable<ITodos | null> = this.edittodoSub$.asObservable()

  private removeAllSub$ = new Subject<void>()
removeAllObs$ = this.removeAllSub$.asObservable()

setRemoveAll(){
  this.removeAllSub$.next()
}

   setNewTodo(todo:ITodos){
    this.newtodoSub$.next(todo)
   }
  
   setEditTodo(todo:ITodos){
      this.edittodoSub$.next(todo)
   }
   setUpdateTodo(todo:ITodos){
      this.updatetodoSub$.next(todo)
   }

   setRemoveTOdo(id:string){
    this.removeodoSub$.next(id)
   }
  fetchAllTodo(): Observable<any>{
   return this._http.get<any>(this.TODO_URL).pipe(
      map((obj)=>{
        let todoArr = []
        for (const key in obj) {
          todoArr.unshift({...obj[key], todoId: key})
        }
        return todoArr
      })
    )
  }


   createTodo(todo: ITodos) : Observable<any>{
        return this._http.post<any>(this.TODO_URL,todo)
   }

   removeTodo(id: string): Observable<any>{
      return this._http.delete<any>(`${this.BASE_URL}/todos/${id}.json`)
   }

   updatedTodo(todo:ITodos): Observable<any>{
     return this._http.patch<any>(`${this.BASE_URL}/todos/${todo.todoId}.json`, todo)
   }

   allRemoveItem(): Observable<any> {
      return  this._http.delete<any>(this.TODO_URL)
   
   }
}
