export class BankingError extends Error{

    constructor(message,code){
        super(message);
            this.name="BankingError";
            this.code=code;
    }
}