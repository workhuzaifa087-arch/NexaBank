import { Customer } from "../models/Customer.js";

import { BankingError } from "../utils/BankingError.js";


export class CustomerService {

    // Store all customers
    #customers = [];


    // Create a new customer
    createCustomer(customerName, email, phone, address = "") {

        // Validate customer name
        if (
            typeof customerName !== "string" ||
            customerName.trim() === ""
        ) {

            throw new BankingError(
                "Customer name is required",
                "INVALID_CUSTOMER_NAME"
            );

        }


        // Validate email
        if (
            typeof email !== "string" ||
            !email.includes("@")
        ) {

            throw new BankingError(
                "Invalid email address",
                "INVALID_EMAIL"
            );

        }


        // Check whether email already exists
        const existingCustomer = this.#customers.find(
            customer => customer.email.toLowerCase() === email.trim().toLowerCase()
        );


        if (existingCustomer) {

            throw new BankingError(
                "Customer already exists",
                "DUPLICATE_CUSTOMER"
            );

        }


        // Create customer object
        const customer = new Customer(
            customerName.trim(),
            email.trim(),
            phone,
            address
        );


        // Store customer
        this.#customers.push(customer);


        return customer;

    }


    // Find customer using ID
    getCustomerById(customerId) {

        const customer = this.#customers.find(
            customer => customer.customerId === customerId
        );


        if (!customer) {

            throw new BankingError(
                "Customer not found",
                "CUSTOMER_NOT_FOUND"
            );

        }


        return customer;

    }


    // Get all customers
    getAllCustomers() {

        return [...this.#customers];

    }

}