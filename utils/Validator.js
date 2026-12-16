import {BankingError} from  "./BankingError.js";

export function validateAmount(amount){

    if(typeof amount !== "number" || !Number.isFinite(amount)||amount<=0){
throw new BankingError("Invalid amount","INVALID_AMOUNT");
    }
    if(Number(amount.toFixed(2)) !== amount){
          throw new BankingError(
            "Amount cannot have more than 2 decimal places",
            "INVALID_PRECISION"
        );                                                      
    }
    return true;
}