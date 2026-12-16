import { readFile, writeFile, mkdir } from "node:fs/promises";

import { dirname } from "node:path";

import { BankingError } from "../utils/BankingError.js";


const VALID_COLLECTIONS = [
    "customers",
    "accounts",
    "transactions"
];


export class Database {

    constructor(filePath = "./storage/database.json") {

        this.filePath = filePath;

    }


    // Create an empty database
    #createEmptyDatabase() {

        return {

            customers: [],

            accounts: [],

            transactions: []

        };

    }


    // Initialize database
    async initialize() {

        const data = await this.readData();

        await this.writeData(data);

        return true;

    }


    // Read database information
    async readData() {

        try {

            const content = await readFile(
                this.filePath,
                "utf-8"
            );


            const data = JSON.parse(content);


            if (
                data === null ||
                typeof data !== "object" ||
                Array.isArray(data)
            ) {

                throw new BankingError(
                    "Invalid database format",
                    "INVALID_DATABASE_FORMAT"
                );

            }


            return {

                customers: Array.isArray(data.customers)
                    ? data.customers : [],

                accounts: Array.isArray(data.accounts)
                    ? data.accounts : [],

                transactions: Array.isArray(data.transactions)
                    ? data.transactions : []

            };

        }

        catch (error) {

            if (error instanceof BankingError) {
                throw error;
            }

            // File does not exist yet
            if (error.code === "ENOENT") {

                return this.#createEmptyDatabase();

            }


            throw new BankingError(
                "Unable to read database",
                "DATABASE_READ_FAILED"
            );

        }

    }


    // Write information into database
    async writeData(data) {

        if (
            data === null ||
            typeof data !== "object" ||
            Array.isArray(data)
        ) {

            throw new BankingError(
                "Invalid database data",
                "INVALID_DATABASE_DATA"
            );

        }


        try {

            // Ensure storage folder exists
            await mkdir(dirname(this.filePath), {
                recursive: true
            });


            // Convert JavaScript object into JSON
            const jsonData = JSON.stringify(
                data,
                null,
                2
            );


            // Save information into file
            await writeFile(
                this.filePath,
                jsonData,
                "utf-8"
            );

        }

        catch (error) {

            if (error instanceof BankingError) {
                throw error;
            }

            throw new BankingError(
                "Unable to save database",
                "DATABASE_WRITE_FAILED"
            );

        }

    }


    // Get a particular collection
    async getCollection(collectionName) {

        if (!VALID_COLLECTIONS.includes(collectionName)) {

            throw new BankingError(
                "Invalid collection name",
                "INVALID_COLLECTION"
            );

        }


        const data = await this.readData();

        return data[collectionName];

    }


    // Save a particular collection
    async saveCollection(collectionName, items) {

        if (!VALID_COLLECTIONS.includes(collectionName)) {

            throw new BankingError(
                "Invalid collection name",
                "INVALID_COLLECTION"
            );

        }


        if (!Array.isArray(items)) {

            throw new BankingError(
                "Collection must be an array",
                "INVALID_COLLECTION_DATA"
            );

        }


        const data = await this.readData();


        data[collectionName] = items;


        await this.writeData(data);


        return items;

    }

}   