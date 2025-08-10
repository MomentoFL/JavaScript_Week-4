console.log("hi");

const incomeCal = {
    totalIncome: 0,

    calculateTotalincome: function() {
    let incomeAdd = Number(document.getElementById("incomeID").value);
    let incomeAdd1 = Number(document.getElementById("incomeID1").value);
    let incomeAdd2 = Number(document.getElementById("incomeID2").value);

        this.totalIncome = incomeAdd + incomeAdd1 + incomeAdd2;
        document.getElementById("totalIncome").value = this.totalIncome;
    }
};

function copyText() {
    incomeCal.calculateTotalincome();
}

const expenseCal = {
    totalExpense: 0,

    calculateTotalexpense: function() {
    let expenseAdd = Number(document.getElementById("expensesID").value);
    let expenseAdd1 = Number(document.getElementById("expensesID1").value);
    let expenseAdd2 = Number(document.getElementById("expensesID2").value);

    this.totalExpense = expenseAdd + expenseAdd1 + expenseAdd2;
    document.getElementById("totalExpenses").value = this.totalExpense;
    }


};

function copyText1() {
    expenseCal.calculateTotalexpense();
}


function calculate() {
    let incomeAmount = Number(document.getElementById("totalIncome").value);
    let expensesAmount = Number(document.getElementById("totalExpenses").value);

    document.getElementById("totalAmount").value = incomeAmount - expensesAmount;
}




