import { BankAccount } from "../models/BankAccount.js";

import { BankingError } from "../utils/BankingError.js";


export class TransactionService {


    // Get all transactions
    getTransactionHistory(account) {

        // Check account validity
        if (!(account instanceof BankAccount)) {

            throw new BankingError(
                "Invalid bank account",
                "INVALID_ACCOUNT"
            );

        }

        return account.getTransactionHistory();

    }


    // Get transactions by type
    getTransactionsByType(account, type) {

        // Validate account
        if (!(account instanceof BankAccount)) {

            throw new BankingError(
                "Invalid bank account",
                "INVALID_ACCOUNT"
            );

        }


        // Validate transaction type
        if (
            typeof type !== "string" ||
            type.trim() === ""
        ) {

            throw new BankingError(
                "Invalid transaction type",
                "INVALID_TRANSACTION_TYPE"
            );

        }


        const transactionType = type.trim().toUpperCase();


        // Filter transactions
        return account.getTransactionHistory().filter(

            transaction => transaction.type === transactionType

        );

    }


    // Find transaction using ID
    getTransactionById(account, transactionId) {

        // Validate account
        if (!(account instanceof BankAccount)) {

            throw new BankingError(
                "Invalid bank account",
                "INVALID_ACCOUNT"
            );

        }


        // Search transaction
        const transaction = account.getTransactionHistory().find(

            transaction => transaction.id === transactionId

        );


        // Check whether transaction exists
        if (!transaction) {

            throw new BankingError(
                "Transaction not found",
                "TRANSACTION_NOT_FOUND"
            );

        }


        return transaction;

    }

}