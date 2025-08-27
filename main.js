let btn = document.getElementById("btn");

btn.addEventListener("click", function() {
    // Collect user input
    function loanQualification () {
        let userData = {
            loanAmount: parseInt(document.getElementById("loanAmount").value),
            accountBal: parseInt(document.getElementById("accountBal").value),
            creditHistory: new Date(document.getElementById("creditHistory").value),
            lastDepositDate: new Date(document.getElementById("lastDepositDate").value),
            lastLoanCollection: new Date(document.getElementById("lastLoanCollection").value),
            loanRepaymentPeriod: parseInt(document.getElementById("loanRepaymentPeriod").value), // expect months
            accountType: document.getElementById("accountType").value
        };
        checkLoanQualification(userData);
    } 

    function checkLoanQualification(userData) { 
        let display = document.getElementById("display");
        let points = 0;
        let today = new Date();
        
        // Rule 1: loan amount must not exceed account balance
        if (userData.accountBal >= userData.loanAmount) {
            points += 10;
        } else {
            points -= 10;
        }

        // Rule 2: credit history should be more than 6 months
        let creditMonths = (today.getFullYear() - userData.creditHistory.getFullYear()) * 12 + (today.getMonth() - userData.creditHistory.getMonth());
        if (creditMonths > 6) {
            points += 10;
        }

        // Rule 3: last deposit should be within current month
        if (today.getFullYear() === userData.lastDepositDate.getFullYear() && 
            today.getMonth() === userData.lastDepositDate.getMonth()) {
            points += 5;
        }

        // Rule 4: last loan collection should be more than 6 months ago
        let monthsSinceLoan = (today.getFullYear() - userData.lastLoanCollection.getFullYear()) * 12 + (today.getMonth() - userData.lastLoanCollection.getMonth());
        if (monthsSinceLoan > 6) {
            points += 10;
        }

        // Rule 5: repayment period should be less than 6 months
        if (userData.loanRepaymentPeriod < 6) {
            points += 10;
        }

        // Rule 6: account type
        if (userData.accountType === "current") {
            points += 10;
        } else if (userData.accountType === "savings") {
            points += 5;
        }

        // Final decision
        if (points > 30) {
            display.innerHTML = `
                <p>✅ Loan approved, met the requirements</p>
                <p>Total Points: ${points}</p>
            `;
        } else {
            display.innerHTML = `
                <p>❌ Loan rejected, didn't meet the required standard</p>
                <p>Total Points: ${points}</p>
            `;
        }
    }

    loanQualification();
});
