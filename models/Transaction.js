import { generateID } from "../utils/IDGenerator.js";

export class Transaction{
    constructor(type, amountPaise, decription, transferId = null){
        this.Id=generateID("TNX");
        this.type = type;
        this.amountPaise = amountPaise;
        this.decription = decription;
        this.transferId=transferId;
    }
}