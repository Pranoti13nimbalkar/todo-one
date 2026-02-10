import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { delay, finalize, Observable } from 'rxjs';
import { AuthService } from '../services/auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(private _authServ: AuthService) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    
    this._authServ.setIsLodingStatus(true)

     const modifiedReq= request.clone({
      setHeaders :{
        "Auth": "Token from LS"
      }
     })
    return next.handle(modifiedReq)
.pipe(
    
  finalize(()=>{
    this._authServ.setIsLodingStatus(false)
  })
)
  }
}
