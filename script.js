 class BankingError extends Error{
    constructor(message, code){
        super(message);
        this.name ="BankingError";
        this.code=  code;   
    }
 }
 
 
 
 class SavingsAccount extends BankAccount {

    constructor(accountNumber, customerName, openingBalance, minimumBalance) {

        super(accountNumber, customerName, openingBalance);

        this.minimumBalance = minimumBalance;
    }

}
 
 
 
 class BankAccount {
    #balance;

    constructor(accountNumber, customerName, openingBalance = 0) {
        this.accountNumber = accountNumber;
        this.customerName = customerName;
        this.#balance = openingBalance;
        this.transactions = [];
        this.status = "active";
    }

    getBalance() {
        return this.#balance;
    }

    deposit(amount) {
        if (this.status !== "active") {
            throw new Error("ACCOUNT INVALID");
        }

        if (typeof amount !== "number" || amount <= 0) {
            throw new Error("INVALID AMOUNT");
        }

        this.#balance += amount;

        this.transactions.push({
            id: "TXN" + (this.transactions.length + 1),
            type: "deposit",
            amount: amount,
            date: new Date(),
            description: "Cash deposit"
        });
    }

    withdraw(amount) {
        if (this.status !== "active") {
            throw new Error("ACCOUNT INVALID");
        }

        if (typeof amount !== "number" || amount <= 0) {
            throw new Error("INVALID AMOUNT");
        }
 
        if(amount>this.#balance){
            throw new BankingError( "Insufficient balance",   "INSUFFICIENT_BALANCE"); 
        }

        this.#balance -= amount;

        this.transactions.push({
            id: "TXN" + (this.transactions.length + 1),
            type: "withdraw",
            amount: amount,
            date: new Date(),
            description: "Cash Withdraw"
        });
    }

    // Transfer method
    transfer(receiverAccount, amount) {
        if (!(receiverAccount instanceof BankAccount)) {
            throw new Error("Invalid receiver account");
        }

        if (receiverAccount === this) {
            throw new Error("Cannot transfer to your own account");
        }

        if (receiverAccount.status !== "active") {
            throw new Error("Receiver account is inactive");
        }

        this.withdraw(amount);
        receiverAccount.deposit(amount);

        console.log("Transfer successful!");
    }

        getTransactionHistory(){
    return this.transactions;
}

freezeAccount() {
    if(this.status==="frozen"){
        throw new Error("Account is frozen");
    }
    this.status="frozen";

    console.log("Account frozen successsfully!");
}
unfreezeAccount(){
    if(this.status==="Active"){
    throw new Error("Account is all ready active ");
}
 this.status="Active";

   console.log("Account Active successsfully!");
    } // CLASS ENDS HERE

    closeAccount(){
        if(this.status==="closed"){
         throw new Error("Account is already closed");
        }
        this.status="closed";

        console.log("Account closed successsfully!");
    }


        getAccountDetails(){
                console.log("Account Number:",this.accountNumber);
                 console.log("Custumer Name:",this.customerName);
                  console.log("Current Balance:",this.#balance);
                   console.log("Account Number:",this.accountNumber);
        }

      

}

// OBJECT CREATION STARTS HERE

const account1 = new BankAccount(101, "Huzaifa", 5000);
const account2 = new BankAccount(102, "Rahul", 3000);

// Transactions
account1.deposit(2000);
account1.withdraw(1000);

account1.transfer(account2, 2000);

// Display balances
console.log("Huzaifa:", account1.getBalance());
console.log("Rahul:", account2.getBalance());

console.log(account1.transactions);
console.log(account2.transactions);


console.log(account1.getTransactionHistory());
console.log(account1.getTransactionHistory());


account1.freezeAccount();

console.log(account1.status);

account1.unfreezeAccount();

console.log(account1.status);


account1.closeAccount();

account1.getAccountDetails();


try {
    account1.withdraw(100000);
}
catch (error) {
    console.log(error.name);
    console.log(error.message);
    console.log(error.code);
}


