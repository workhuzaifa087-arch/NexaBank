import { BankAccount } from "./BankAccount.js";


export class CurrentAccount extends BankAccount {

    constructor(accountNumber, customerName, openingBalance = 0) {

        super(accountNumber, customerName, openingBalance);

    }


    getAccountDetails() {

        return {

            ...super.getAccountDetails(),

            accountType: "CURRENT"

        };

    }

}