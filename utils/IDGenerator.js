import { randomUUID } from "node:crypto";

export function generateID(prefix) {

    return prefix + "-" + randomUUID();

}