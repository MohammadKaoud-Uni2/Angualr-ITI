import { createReducer, on } from "@ngrx/store";
import { counterAction, decreaseCounter } from "./counter.action";
const initState=0;
 export const counterReducer=createReducer(
    initState
    ,on(counterAction,(state)=>state+1)
    ,on(decreaseCounter,(state)=>state-1)
) 
