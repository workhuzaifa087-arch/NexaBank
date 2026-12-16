import { BankAccount } from "../models/BankAccount.js";

import { BankingError } from "../utils/BankingError.js";


export class ReportService {

    // Convert paise into formatted Indian currency
    #formatPaise(amountPaise) {

        return new Intl.NumberFormat("en-IN", {

            style: "currency",

            currency: "INR"

        }).format(amountPaise / 100);

    }


    // Generate complete account statement
    generateAccountStatement(account) {

        // Validate account
        if (!(account instanceof BankAccount)) {

            throw new BankingError(
                "Invalid bank account",
                "INVALID_ACCOUNT"
            );

        }


        // Get transaction history
        const transactions = account.getTransactionHistory();


        // Sort transactions by date
        transactions.sort((a, b) => {

            return new Date(a.date) - new Date(b.date);

        });


        // Store transaction totals in paise
        const totals = {

            deposits: 0,

            withdrawals: 0,

            transfersIn: 0,

            transfersOut: 0,

            reversals: 0

        };


        // Calculate transaction totals
        for (const transaction of transactions) {

            switch (transaction.type) {

                case "DEPOSIT":

                    totals.deposits += transaction.amountPaise;

                    break;


                case "WITHDRAW":

                    totals.withdrawals += transaction.amountPaise;

                    break;


                case "TRANSFER_IN":

                    totals.transfersIn += transaction.amountPaise;

                    break;


                case "TRANSFER_OUT":

                    totals.transfersOut += transaction.amountPaise;

                    break;


                case "REVERSAL":

                    totals.reversals += transaction.amountPaise;

                    break;

            }

        }


        // Calculate total money received
        const totalCredits =

            totals.deposits +
            totals.transfersIn +
            totals.reversals;


        // Calculate total money sent
        const totalDebits =

            totals.withdrawals +
            totals.transfersOut;


        // Return complete report
        return {

            accountDetails: account.getAccountDetails(),

            generatedAt: new Date(),

            transactions: transactions,

            summary: {

                totalDeposits: this.#formatPaise(totals.deposits),

                totalWithdrawals: this.#formatPaise(totals.withdrawals),

                totalTransfersIn: this.#formatPaise(totals.transfersIn),

                totalTransfersOut: this.#formatPaise(totals.transfersOut),

                totalReversals: this.#formatPaise(totals.reversals),

                totalCredits: this.#formatPaise(totalCredits),

                totalDebits: this.#formatPaise(totalDebits),

                currentBalance: account.getFormattedBalance()

            }

        };

    }


    // Get only transaction summary
    getTransactionSummary(account) {

        const report = this.generateAccountStatement(account);

        return report.summary;

    }

}