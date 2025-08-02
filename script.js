document.addEventListener("DOMContentLoaded", () => {
    const loggedInUser = localStorage.getItem("loggedInUser");

    // LOGIN PAGE
    if (document.getElementById("loginForm")) {
        document.getElementById("loginForm").addEventListener("submit", (e) => {
            e.preventDefault();
            const username = document.getElementById("loginUsername").value;
            const password = document.getElementById("loginPassword").value;
            const storedUser = JSON.parse(localStorage.getItem(username));

            if (storedUser && storedUser.password === password) {
                localStorage.setItem("loggedInUser", username);
                window.location.href = "home.html";
            } else {
                document.getElementById("loginError").innerText = "Wrong username or password!";
            }
        });
    }

    // SIGN-UP PAGE
    if (document.getElementById("signupForm")) {
        document.getElementById("signupForm").addEventListener("submit", (e) => {
            e.preventDefault();
            const username = document.getElementById("signupUsername").value;
            const password = document.getElementById("signupPassword").value;

            if (localStorage.getItem(username)) {
                document.getElementById("signupError").innerText = "Username already exists!";
            } else {
                localStorage.setItem(username, JSON.stringify({ username, password, income: 0, expenses: [] }));
                alert("Account created successfully! Please login.");
                window.location.href = "index.html";
            }
        });
    }

    // HOME PAGE
    if (document.body.classList.contains("home-body")) {
        if (!loggedInUser) window.location.href = "index.html";
        const userData = JSON.parse(localStorage.getItem(loggedInUser));
        document.getElementById("welcomeMessage").innerText = `Welcome, ${userData.username}!`;

        const totalIncome = userData.income || 0;
        const totalExpenses = userData.expenses.reduce((sum, exp) => sum + exp.amount, 0);
        const savings = totalIncome - totalExpenses;

        document.getElementById("totalIncome").innerText = `₹ ${totalIncome}`;
        document.getElementById("totalExpenses").innerText = `₹ ${totalExpenses}`;
        document.getElementById("savings").innerText = `₹ ${savings}`;

        document.getElementById("logoutBtn").addEventListener("click", () => {
            localStorage.removeItem("loggedInUser");
            window.location.href = "index.html";
        });
    }

    // PROFILE PAGE
    if (document.body.classList.contains("profile-body")) {
        if (!loggedInUser) window.location.href = "index.html";
        const userData = JSON.parse(localStorage.getItem(loggedInUser));
        document.getElementById("profileUsername").innerText = userData.username;
        document.getElementById("incomeInput").value = userData.income || 0;

        document.getElementById("updateIncomeBtn").addEventListener("click", () => {
            const newIncome = parseFloat(document.getElementById("incomeInput").value) || 0;
            userData.income = newIncome;
            localStorage.setItem(loggedInUser, JSON.stringify(userData));
            document.getElementById("incomeMessage").innerText = "Income updated successfully!";
        });

        document.getElementById("logoutBtn").addEventListener("click", () => {
            localStorage.removeItem("loggedInUser");
            window.location.href = "index.html";
        });
    }

    // EXPENSES PAGE
    if (document.body.classList.contains("expenses-body")) {
        if (!loggedInUser) window.location.href = "index.html";
        const userData = JSON.parse(localStorage.getItem(loggedInUser));
        const expenseList = document.getElementById("expenseList");
        const totalExpensesEl = document.getElementById("totalExpenses");
        const remainingSavingsEl = document.getElementById("remainingSavings");

        function displayExpenses() {
            expenseList.innerHTML = "";
            let totalExpenses = 0;

            userData.expenses.forEach((expense, index) => {
                totalExpenses += expense.amount;
                const li = document.createElement("li");
                li.innerHTML = `${expense.name} - ₹ ${expense.amount}
                    <span class="expense-actions">
                        <button class="edit-btn" data-index="${index}">Edit</button>
                        <button class="delete-btn" data-index="${index}">Delete</button>
                    </span>`;
                expenseList.appendChild(li);
            });

            totalExpensesEl.textContent = totalExpenses;
            remainingSavingsEl.textContent = userData.income - totalExpenses;
        }

        displayExpenses();

        document.getElementById("addExpenseBtn").addEventListener("click", () => {
            const name = document.getElementById("expenseName").value;
            const amount = parseFloat(document.getElementById("expenseAmount").value);

            if (name && amount > 0) {
                userData.expenses.push({ name, amount });
                localStorage.setItem(loggedInUser, JSON.stringify(userData));
                displayExpenses();
                document.getElementById("expenseName").value = "";
                document.getElementById("expenseAmount").value = "";
            } else {
                alert("Please enter valid expense details!");
            }
        });

        expenseList.addEventListener("click", (e) => {
            if (e.target.classList.contains("delete-btn")) {
                const index = e.target.dataset.index;
                userData.expenses.splice(index, 1);
                localStorage.setItem(loggedInUser, JSON.stringify(userData));
                displayExpenses();
            }
            if (e.target.classList.contains("edit-btn")) {
                const index = e.target.dataset.index;
                const expense = userData.expenses[index];
                const newName = prompt("Edit Expense Name:", expense.name);
                const newAmount = parseFloat(prompt("Edit Expense Amount:", expense.amount));
                if (newName && newAmount > 0) {
                    userData.expenses[index] = { name: newName, amount: newAmount };
                    localStorage.setItem(loggedInUser, JSON.stringify(userData));
                    displayExpenses();
                }
            }
        });

        document.getElementById("logoutBtn").addEventListener("click", () => {
            localStorage.removeItem("loggedInUser");
            window.location.href = "index.html";
        });
    }
});
