import { BankAccount } from "../models/BankAccount.js";

import { BankingError } from "../utils/BankingError.js";

import { generateID } from "../utils/IDGenerator.js";

import { validateAmount } from "../utils/Validator.js";


export class TransferService {


    // Transfer money between two accounts
    transfer(senderAccount, receiverAccount, amount) {


        // Validate sender account
        if (!(senderAccount instanceof BankAccount)) {

            throw new BankingError(
                "Invalid sender account",
                "INVALID_SENDER"
            );

        }


        // Validate receiver account
        if (!(receiverAccount instanceof BankAccount)) {

            throw new BankingError(
                "Invalid receiver account",
                "INVALID_RECEIVER"
            );

        }


        // Prevent transferring to the same account
        if (senderAccount === receiverAccount) {

            throw new BankingError(
                "Cannot transfer to your own account",
                "SAME_ACCOUNT_TRANSFER"
            );

        }


        // Validate amount
        validateAmount(amount);


        // Convert rupees into paise
        const amountPaise = Math.round(amount * 100);


        // Generate unique transfer ID
        const transferId = generateID("TRF");


        // Deduct money from sender
        senderAccount._debitForTransfer(
            amountPaise,
            transferId
        );


        try {

            // Add money to receiver
            receiverAccount._creditForTransfer(
                amountPaise,
                transferId
            );

        }

        catch (error) {

            // Return money to sender
            senderAccount._reverseTransfer(
                amountPaise,
                transferId
            );


            throw new BankingError(
                `Transfer failed: ${error.message}. Money returned to sender.`,
                "TRANSFER_FAILED"
            );

        }


        // Return transfer information
        return {

            success: true,

            transferId: transferId,

            amount: amount,

            message: "Transfer successful"

        };

    }

}