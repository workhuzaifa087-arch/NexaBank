// ======================================
// IMPORT SERVICES
// ======================================

import { CustomerService } from "./services/CustomerService.js";

import { AccountService } from "./services/AccountService.js";

import { TransferService } from "./services/TransferService.js";

import { TransactionService } from "./services/TransactionService.js";

import { ReportService } from "./services/ReportService.js";


// ======================================
// IMPORT BANKING EVENTS
// ======================================

import {
    bankingEvents,
    BANKING_EVENTS
} from "./events/BankingEvents.js";


// ======================================
// CREATE SERVICE OBJECTS
// ======================================

const customerService = new CustomerService();

const accountService = new AccountService();

const transferService = new TransferService();

const transactionService = new TransactionService();

const reportService = new ReportService();


// ======================================
// EVENT LISTENERS
// ======================================

bankingEvents.on(BANKING_EVENTS.CUSTOMER_CREATED, (customer) => {

    console.log("New customer registered:", customer.customerName);

});


bankingEvents.on(BANKING_EVENTS.ACCOUNT_CREATED, (account) => {

    console.log("New bank account created:", account.accountNumber);

});


bankingEvents.on(BANKING_EVENTS.DEPOSIT_MADE, (details) => {

    console.log("Deposit successful:", details.amount);

});


bankingEvents.on(BANKING_EVENTS.TRANSFER_COMPLETED, (details) => {

    console.log("Transfer completed:", details.amount);

});


// ======================================
// MAIN APPLICATION
// ======================================

try {

    // STEP 1: CREATE CUSTOMERS

    const customer1 = customerService.createCustomer(
        "Huzaifa",
        "huzaifa@gmail.com",
        "9876543210",
        "Bhubaneswar"
    );

    const customer2 = customerService.createCustomer(
        "Rahul",
        "rahul@gmail.com",
        "9876543211",
        "Delhi"
    );


    bankingEvents.emit(
        BANKING_EVENTS.CUSTOMER_CREATED,
        customer1
    );

    bankingEvents.emit(
        BANKING_EVENTS.CUSTOMER_CREATED,
        customer2
    );


    // STEP 2: CREATE BANK ACCOUNTS

    const account1 = accountService.createAccount(
        customer1,
        "SAVINGS",
        20000,
        5000
    );

    const account2 = accountService.createAccount(
        customer2,
        "CURRENT",
        5000
    );


    bankingEvents.emit(
        BANKING_EVENTS.ACCOUNT_CREATED,
        account1
    );

    bankingEvents.emit(
        BANKING_EVENTS.ACCOUNT_CREATED,
        account2
    );


    // STEP 3: DEPOSIT MONEY

    account1.deposit(1000);

    bankingEvents.emit(BANKING_EVENTS.DEPOSIT_MADE, {

        accountNumber: account1.accountNumber,

        amount: 1000

    });


    // STEP 4: TRANSFER MONEY

    const transferResult = transferService.transfer(
        account1,
        account2,
        2000
    );


    bankingEvents.emit(
        BANKING_EVENTS.TRANSFER_COMPLETED,
        transferResult
    );


    console.log("\n========== ACCOUNT DETAILS ==========");


    console.log("Huzaifa:");

    console.log(account1.getAccountDetails());


    console.log("\nRahul:");

    console.log(account2.getAccountDetails());


    // STEP 5: DISPLAY TRANSACTION HISTORY

    console.log("\n========== TRANSACTION HISTORY ==========");

    console.log(
        transactionService.getTransactionHistory(account1)
    );


    // STEP 6: GENERATE REPORT

    console.log("\n========== ACCOUNT REPORT ==========");

    console.log(
        reportService.getTransactionSummary(account1)
    );


    console.log("\nNexaBank application executed successfully!");


}

catch (error) {

    console.log("Banking Error:", error.name);

    console.log("Message:", error.message);

    console.log("Error Code:", error.code);

}