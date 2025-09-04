
const expenseForm = document.getElementById("expenseForm");
const transactionsTable = document
    .getElementById("transactionsTable")
    .querySelector("tbody");

expenseForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const date = document.getElementById("date").value;
    const amount = document.getElementById("amount").value;
    const category = document.getElementById("category").value;
    const account = document.getElementById("account").value;
    const note = document.getElementById("note").value;

    if (!date || !amount) {
        alert("Please enter at least date and amount!");
        return;
    }

    const row = document.createElement("tr");
    row.innerHTML = `
    <td>${date}</td>
    <td>${note || account}</td>
    <td>${category}</td>
    <td>-₹${amount}</td>`;

    transactionsTable.prepend(row);

    expenseForm.reset();
});
