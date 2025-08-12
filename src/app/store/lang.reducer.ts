import { createReducer, on } from "@ngrx/store";
import { langChange } from "./lang.action";
let initlang="en"

 export const langReducer=createReducer(
    initlang
    ,on(langChange,(state,action)=>action.lang)

) 