// Global array to store transactions
let transactions = [];

// 1. Load transactions from localStorage
function loadTransactions() {
  transactions = JSON.parse(localStorage.getItem('transactions')) || [];
  renderTransactions(transactions);
  updateTotals();
}

// 2. Add new transaction
function addTransaction() {
  const description = document.getElementById('description').value.trim();
  const amount = parseFloat(document.getElementById('amount').value);
  const type = document.getElementById('type').value;

  // Validation
  if (description === '' || isNaN(amount) || amount <= 0) {
    alert("Please enter valid data");
    return;
  }

  const transaction = {
    id: Date.now(),
    description,
    amount,
    type,
    date: new Date().toLocaleDateString()
  };

  transactions.push(transaction);

  // Save to localStorage
  localStorage.setItem('transactions', JSON.stringify(transactions));

  renderTransactions(transactions);
  updateTotals();

  // Clear form
  document.getElementById('description').value = '';
  document.getElementById('amount').value = '';
}

// 3. Delete transaction
function deleteTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);

  localStorage.setItem('transactions', JSON.stringify(transactions));

  renderTransactions(transactions);
  updateTotals();
}

// 4. Update totals
function updateTotals() {
  let income = 0;
  let expense = 0;

  transactions.forEach(t => {
    if (t.type === 'income') {
      income += t.amount;
    } else {
      expense += t.amount;
    }
  });

  const balance = income - expense;

  document.getElementById('totalIncome').innerText = `$${income.toFixed(2)}`;
  document.getElementById('totalExpense').innerText = `$${expense.toFixed(2)}`;
  document.getElementById('balance').innerText = `$${balance.toFixed(2)}`;
  document.getElementById('netBalance').innerText = `$${balance.toFixed(2)}`;
}

// 5. Render transactions
function renderTransactions(transactions) {
  const list = document.getElementById('transactionsList');
  list.innerHTML = '';

  transactions.forEach(t => {
    const div = document.createElement('div');
    div.classList.add('transaction-item');

    div.innerHTML = `
      <div class="transaction-info">
        <h4>${t.description}</h4>
        <small>${t.date}</small>
      </div>
      <div class="transaction-amount ${t.type}">
        ${t.type === 'income' ? '+' : '-'}$${t.amount.toFixed(2)}
      </div>
      <button class="delete-btn" onclick="deleteTransaction(${t.id})">Delete</button>
    `;

    list.appendChild(div);
  });
}

// ===== INITIALIZE APP =====
loadTransactions();

// ===== EVENT LISTENERS =====
document.addEventListener('DOMContentLoaded', function() {

  // Enter key support
  document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      addTransaction();
    }
  });

});