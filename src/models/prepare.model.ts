import { ICard } from "./card.model";
export interface IPrepare{
    card? : ICard[],
    SelectedCard_1?:ICard;
    SelectedCard_2?:ICard;
    SelectedIndex_1?:number;
    SelectedIndex_2?:number;
    progress?:number;
  
}