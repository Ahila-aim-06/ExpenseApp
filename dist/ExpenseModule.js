"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BusinessExpense = exports.BasicExpense = void 0;
class BasicExpense {
    constructor(id, amount, category, transaction) {
        this.id = id;
        this.amount = amount;
        this.category = category;
        this.transaction = transaction;
    }
    getSummary() {
        return `ID: ${this.id}, Amount: ${this.amount}, Category: ${this.category}, Date: ${this.transaction[0]}, Desc: ${this.transaction[1]}`;
    }
}
exports.BasicExpense = BasicExpense;
class BusinessExpense extends BasicExpense {
    constructor(id, amount, category, transaction, gst) {
        super(id, amount, category, transaction);
        this.gst = gst;
    }
    getSummary() {
        return `${super.getSummary()}, GST: ${this.gst}`;
    }
}
exports.BusinessExpense = BusinessExpense;
