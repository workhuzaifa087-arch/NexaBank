    import { generateID } from "../utils/IDGenerator.js";

    export class Customer {
        constructor(CustomerName, email, phone, address= ""){
        this.customerId = generateID("CUS");
        this.customerName = customerName;
        this.email = email;
        this.phone  = phone;
        this.address = address;
        this.accountNumber =  [];
        this.createdAt = new Date();
        }
        addAccount(accountNumber){

            if (!this.accountNumbers.includes(accountNumber)) {

                this.accountNumbers.push(accountNumber);

            }

        }
    }
        