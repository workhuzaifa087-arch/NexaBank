import { BankAccount } from "./BankAccount.js";
import { BankingError } from "../utils/BankingError.js";

export class SavingsAccount extends BankAccount {
    #minimumBalance;

    constructor(accountNumber, customerName, openingBalance, minimumBalance){
        super(accountNumber,  customerName, openingBalance);
        if(typeof minimumBalance !=="number" || !Number.isFinite(minimumBalance)||minimumBalance < 0 || Number(minimumBalance.toFixed(2)) !== minimumBalance){
            throw new BankingError(  "Invalid minimum balance",
                "INVALID_MINIMUM_BALANCE")
        }
        this.#minimumBalance = Math.round(minimumBalance*100);
    }
      _validateWithdrawal(amountPaise) {

        // First check parent's withdrawal rules
        super._validateWithdrawal(amountPaise);

        const remainingBalance =
            Math.round(this.getBalance() * 100) - amountPaise;


        if (remainingBalance < this.#minimumBalance) {

            throw new BankingError(
                "Minimum balance must be maintained",
                "MIN_BALANCE_VIOLATION"
            );

        }

    }
 getAccountDetails() {

        return {

            ...super.getAccountDetails(),

            minimumBalance: new Intl.NumberFormat("en-IN", {

                style: "currency",

                currency: "INR"

            }).format(this.#minimumBalance / 100)

        };

    }

}

