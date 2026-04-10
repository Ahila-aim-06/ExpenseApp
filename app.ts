import { BasicExpense, BusinessExpense, TransactionInfo } from "./ExpenseModule";

// Array to store all expenses
const expenses: BasicExpense[] = [];

// Adding transactions
const t1: TransactionInfo = ["2026-04-10", "Food"];
const t2: TransactionInfo = ["2026-04-11", "Office Supplies"];

const e1 = new BasicExpense(1, 500, "Personal", t1);
const e2 = new BusinessExpense(2, 1000, "Business", t2, 18);

expenses.push(e1);
expenses.push(e2);

// Print summaries
expenses.forEach(e => {
    console.log(e.getSummary());
});

// Total calculation function
function calculateTotal(expenses: BasicExpense[]): number {
    let total = 0;
    expenses.forEach(e => total += e.amount);
    return total;
}

console.log("Total Expense:", calculateTotal(expenses));