import { inject, Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { pipe,of, take, tap } from "rxjs";
import { Action } from "rxjs/internal/scheduler/Action";
import { langChange } from "./lang.action";

@Injectable()
export class LangaugeEffect{
     private actions$=inject(Actions)
    saveLanguage=createEffect(()=>this.actions$.pipe(
        ofType(langChange),
        tap((effect)=>
            localStorage.setItem("language",effect.lang)
        )
    ),{dispatch:false})
}