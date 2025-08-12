export interface Istore{
    name:string,
    imageUrl:string;
    branches:string[]
}
export enum Discount{
    "NoDiscount",
    "10%",
    "20%"
}

export class classStore{
    name?:string
    imageUrl?:string
    branches?:string[]
    discount?:Discount

}
export interface ICategory{
    id:number,
    name:string,
    
}
export interface IProduct{
    id:number,
    name:string,
    price:number,
    quantity:number,
    categoryId:number,
    imgUrl:string,
}