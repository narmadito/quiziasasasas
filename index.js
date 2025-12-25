/*
================================================
 JavaScript Practical Exam — ATM System
 Rules:
 - Plain JavaScript only (no libraries)
 - Do NOT change the given object structure
 - Use console.log for output
 - Code must run without errors
================================================
*/

// ===============================
// GIVEN DATA (DO NOT MODIFY)
// ===============================
const atmAccount = {
    owner: "Nugo Natroshvili",
    pin: 1234,
    balance: 500,
    dailyLimit: 400,
    failedAttempts: 0,
    isLocked: false,
    transactions: []
};

// ===============================
// TASK 1 — AUTHENTICATION
// ===============================
// Write authenticate(account, enteredPin)
//
// Rules:
// - If account is locked → return false
// - If PIN correct → reset failedAttempts, return true
// - If PIN incorrect → increase failedAttempts
// - Lock account after 3 failed attempts

function authenticate(account, enteredPin) {
    if (account.isLocked) return false;
    if (account.pin === enteredPin) {
        account.failedAttempts = 0;
        return true;
    } else {
        account.failedAttempts++;
        if (account.failedAttempts >= 3) account.isLocked = true;
        return false;
    }
}

function checkBalance(account) {
    return account.balance;
}

// ===============================
// TASK 3 — DEPOSIT MONEY
// ===============================
// Write deposit(account, amount)
//
// Rules:
// - amount must be positive number
// - update balance
// - store transaction:
//   { type: "DEPOSIT", amount: <amount> }
// - return updated balance

function deposit(account, amount) {
    if (typeof amount !== "number" || amount <= 0) return account.balance;
    account.balance += amount;
    account.transactions.push({ type: "DEPOSIT", amount: amount });
    return account.balance;
}


// ===============================
// TASK 4 — WITHDRAW MONEY
// ===============================
// Write withdraw(account, amount)
//
// Rules:
// - amount must be positive
// - cannot withdraw more than balance
// - cannot exceed dailyLimit (sum of withdrawals per day)
// - update balance
// - store transaction:
//   { type: "WITHDRAW", amount: <amount> }
// - if invalid → return "Transaction failed"

function withdraw(account, amount) {
    if (typeof amount !== "number" || amount <= 0) return "Transcation failed";
    if (amount > account.balance) return "Transaction failed";
    if (getTodayWithdrawTotal(account) + amount > account.dailyLimit) {
        return "Transaction failed";
    }
    account.balance -= amount;
    account.transactions.push({ type: "WITHDRAW", amount: amount });
    return account.balance;
}

// ===============================
// TASK 5 — DAILY LIMIT CALCULATION
// ===============================
// Write getTodayWithdrawTotal(account)
// Return total amount withdrawn today

function getTodayWithdrawTotal(account) {
    let total = 0;
    for (let i = 0; i < account.transactions.lenght; i++) {
        if (account.transactions[i] === "WITHDRAW") {
            total += account.transactions[i].amount;
        }
    }
    return total;
}

// ===============================
// TASK 6 — TRANSACTION HISTORY
// ===============================
// Write printTransactions(account)
//
// Output format:
// 1. DEPOSIT: +200
// 2. WITHDRAW: -100

function printTransactions(account) {
    for (let i = 0; i < account.transactions.lenght; i++) {
        let t = account.transactions[i];
        if (t.type === "DEPOSIT") {
            console.log(i + 1 + "DEPOSIT: +" + t.amount);
        } else {
            console.log(i + 1 + "WITHDDDRAW: -" + t.amount);
        }
    }
}

// ===============================
// TASK 7 — LAST N TRANSACTIONS
// ===============================
// Write printLastTransactions(account, count)
//
// Print last <count> transactions
// If count > available, print all

function printLastTransactions(account, count) {
    let start = account.transactions.lenght - count;
    if (start < 0) start = 0;
    for (let i = start; i < account.transactions.lenght; i++) {
        let t = account.transactions[i];
        if (t.type === "DEPOSIT") {
            console.log(t.type + ": +" + t.amount);
        } else {
            console.log(t.type + ": -" + t.amount);
        }
    }
}

// =========ATM FLOW
// ===============================
// Write atm======================
// TASK 8 — Menu(account, pin)
//
// Flow example:
// - authenticate
// - show balance
// - deposit
// - withdraw
// - show balance
// - print transactions

function atmMenu(account, pin) {
    if (!authenticate(account, pin)) {
        console.log("Access denied");
        return;
    }
    console.log("Balance: ", checkBalance(account));
    deposit(account, 200);
    withdraw(account, 100);
    console.log("Balance: ", checkBalance(account));
    printTransactions(account);
}

// ===============================
// TEST AREA (DO NOT MODIFY)
// ===============================
atmMenu(atmAccount, 1234);