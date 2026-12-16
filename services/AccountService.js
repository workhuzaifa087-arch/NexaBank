import { Customer } from "../models/Customer.js";

import { SavingsAccount } from "../models/SavingsAccount.js";

import { CurrentAccount } from "../models/CurrentAccount.js";

import { BankingError } from "../utils/BankingError.js";

import { generateID } from "../utils/IDGenerator.js";

import { validateAmount } from "../utils/Validator.js";


export class AccountService {

    // Store all bank accounts
    #accounts = [];


    // Create a new bank account
    createAccount(customer, accountType, openingBalance = 0, minimumBalance = 0) {

        // Check whether customer is valid
        if (!(customer instanceof Customer)) {

            throw new BankingError(
                "Invalid customer",
                "INVALID_CUSTOMER"
            );

        }


        // Validate account type
        if (typeof accountType !== "string") {

            throw new BankingError(
                "Invalid account type",
                "INVALID_ACCOUNT_TYPE"
            );

        }

        const type = accountType.trim().toUpperCase();


        // Validate opening balance
        if (openingBalance !== 0) {

            validateAmount(openingBalance);

        }


        // Generate unique account number
        const accountNumber = generateID("ACC");

        let account;


        // Create Savings Account
        if (type === "SAVINGS") {

            if (
                typeof minimumBalance !== "number" ||
                !Number.isFinite(minimumBalance) ||
                minimumBalance < 0 ||
                Number(minimumBalance.toFixed(2)) !== minimumBalance
            ) {

                throw new BankingError(
                    "Invalid minimum balance",
                    "INVALID_MINIMUM_BALANCE"
                );

            }


            if (openingBalance < minimumBalance) {

                throw new BankingError(
                    "Opening balance cannot be below minimum balance",
                    "MIN_BALANCE_VIOLATION"
                );

            }


            account = new SavingsAccount(
                accountNumber,
                customer.customerName,
                openingBalance,
                minimumBalance
            );

        }


        // Create Current Account
        else if (type === "CURRENT") {

            account = new CurrentAccount(
                accountNumber,
                customer.customerName,
                openingBalance
            );

        }


        else {

            throw new BankingError(
                "Account type must be SAVINGS or CURRENT",
                "INVALID_ACCOUNT_TYPE"
            );

        }


        // Connect account with customer
        account.customerId = customer.customerId;

        customer.addAccount(accountNumber);


        // Store account
        this.#accounts.push(account);


        return account;

    }


    // Find account using account number
    getAccountByNumber(accountNumber) {

        const account = this.#accounts.find(
            account => account.accountNumber === accountNumber
        );


        if (!account) {

            throw new BankingError(
                "Account not found",
                "ACCOUNT_NOT_FOUND"
            );

        }


        return account;

    }


    // Get all accounts belonging to a customer
    getAccountsByCustomer(customer) {

        if (!(customer instanceof Customer)) {

            throw new BankingError(
                "Invalid customer",
                "INVALID_CUSTOMER"
            );

        }


        return this.#accounts.filter(
            account => account.customerId === customer.customerId
        );

    }


    // Get all accounts
    getAllAccounts() {

        return [...this.#accounts];

    }


    // Freeze account
    freezeAccount(accountNumber) {

        const account = this.getAccountByNumber(accountNumber);

        account.freezeAccount();

        return account.getAccountDetails();

    }


    // Unfreeze account
    unfreezeAccount(accountNumber) {

        const account = this.getAccountByNumber(accountNumber);

        account.unfreezeAccount();

        return account.getAccountDetails();

    }


    // Close account
    closeAccount(accountNumber) {

        const account = this.getAccountByNumber(accountNumber);

        account.closeAccount();

        return account.getAccountDetails();

    }

}