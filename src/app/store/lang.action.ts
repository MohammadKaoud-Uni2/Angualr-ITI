import { createAction, props } from "@ngrx/store";

export const langChange=createAction('langChange',props<{lang:string}>())
