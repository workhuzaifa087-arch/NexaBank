import { EventEmitter } from "node:events";


// Store all banking event names
export const BANKING_EVENTS = Object.freeze({

    CUSTOMER_CREATED: "CUSTOMER_CREATED",

    ACCOUNT_CREATED: "ACCOUNT_CREATED",

    DEPOSIT_MADE: "DEPOSIT_MADE",

    WITHDRAWAL_MADE: "WITHDRAWAL_MADE",

    TRANSFER_COMPLETED: "TRANSFER_COMPLETED",

    ACCOUNT_FROZEN: "ACCOUNT_FROZEN",

    ACCOUNT_UNFROZEN: "ACCOUNT_UNFROZEN",

    ACCOUNT_CLOSED: "ACCOUNT_CLOSED"

});


// Create one shared event emitter
export const bankingEvents = new EventEmitter();