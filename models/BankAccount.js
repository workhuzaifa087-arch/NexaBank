import { BankingError  } from "../utils/BankingError.js";
import { ACCOUNT_STATUS } from "../utils/AccountStatus.js";
import { validateAmount } from "../utils/Validator.js";
import { getTodayDatakey } from "../utils/DateHelper.js";
import { Transaction } from "./Transaction.js";

export class BankAccount{
     
    #balance;
    #transaction  = [];
    #dailyWithdrawalTotal = 0;
    #withdrawalDate = getTodayDatakey();
    #dailyWithdrawalLimit = 5000000;


    constructor(accountNumber, customerName, openingBalance=0){
        this.accountNumber = accountNumber;
        this.customerName = customerName;

        if(openingBalance === 0){
            this.#balance=0;
        }

     else{
            validateAmount(openingBalance);
            this.#balance = Math.round(openingBalance*100);
        }
        
        this.status = ACCOUNT_STATUS.ACTIVE;
    }
    getBalance(){
        return this.#balance/100;
    }

    getFormattedBalanceO(){
        return new Intl.NumberFormat("en-IN",{
            style:"currency",
            currency:"INR"
        }).format(this.getBalance());
    }

    #checkActiveAccount(){
        if(this.status!==ACCOUNT_STATUS.ACTIVE){
            throw new BankingError("Minimum balance must be  maintained","MIN_BALANCE_VIOLATION");
        }
    }
        #recordTransaction(type, amountPaise, descript, transferId = null){

            const transaction = new Transaction(
                type,
                amountPaise,
                descript,
                transferId
            );
            this.#transaction.push(transaction);
        }

             getTransactionHistory(){
            return this.#transaction.map(transaction => ({
                ...transaction,
                
                    data: new Date(transaction.date)
            }));
        }
        deposit(amount){
            this.#checkActiveAccount();
            validateAmount(amount);
            const amountPaise = Math.round(amount*100);
            this.#balance+=amountPaise;
            this.#recordTransaction(
                "DEPOSIT",
                amountPaise,
                "Cash deposit"
            );
            return this.getBalance();
        }
 // Check withdrawal conditions
    _validateWithdrawal(amountPaise) {

        if (amountPaise > this.#balance) {

            throw new BankingError(
                "Insufficient balance",
                "INSUFFICIENT_BALANCE"
            );

        }

        const today = getTodayDateKey();

        if (today !== this.#withdrawalDate) {

            this.#withdrawalDate = today;

            this.#dailyWithdrawalTotal = 0;

        }

        if (
            this.#dailyWithdrawalTotal + amountPaise >
            this.#dailyWithdrawalLimit
        ) {

            throw new BankingError(
                "Daily withdrawal limit exceeded",
                "DAILY_LIMIT_EXCEEDED"
            );

        }

    }



 //withdraw money
     withdraw(amount) {

        this.#checkActiveAccount();

        validateAmount(amount);

        const amountPaise = Math.round(amount * 100);

        this._validateWithdrawal(amountPaise);

        this.#balance -= amountPaise;

        this.#dailyWithdrawalTotal += amountPaise;

        this.#recordTransaction(
            "WITHDRAW",
            amountPaise,
            "Cash withdrawal"
        );

        return this.getBalance();

    }


    // Freeze account
    freezeAccount() {

        if (this.status === ACCOUNT_STATUS.CLOSED) {

            throw new BankingError(
                "Closed account cannot be frozen",
                "ACCOUNT_CLOSED"
            );

        }

        if (this.status !== ACCOUNT_STATUS.ACTIVE) {

            throw new BankingError(
                "Only active accounts can be frozen",
                "INVALID_STATUS_CHANGE"
            );

        }

        this.status = ACCOUNT_STATUS.FROZEN;

    }


    // Unfreeze account
    unfreezeAccount() {

        if (this.status === ACCOUNT_STATUS.CLOSED) {

            throw new BankingError(
                "Closed account cannot be unfrozen",
                "ACCOUNT_CLOSED"
            );

        }

        if (this.status !== ACCOUNT_STATUS.FROZEN) {

            throw new BankingError(
                "Only frozen accounts can be unfrozen",
                "INVALID_STATUS_CHANGE"
            );

        }

        this.status = ACCOUNT_STATUS.ACTIVE;

    }


    // Close account
    closeAccount() {

        if (this.status === ACCOUNT_STATUS.CLOSED) {

            throw new BankingError(
                "Account is already closed",
                "ACCOUNT_ALREADY_CLOSED"
            );

        }

        this.status = ACCOUNT_STATUS.CLOSED;

    }


    // Get account details
    getAccountDetails() {

        return {

            accountNumber: this.accountNumber,

            customerName: this.customerName,

            balance: this.getFormattedBalance(),

            status: this.status

        };

    }






}