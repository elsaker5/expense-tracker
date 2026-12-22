const expenseForm = document.querySelector(".expense-form");
const filterChip = document.querySelectorAll(".filter-chip");
const descriptionData = document.getElementById("description");
const amountData = document.getElementById("amount");
const categoryDAta = document.getElementById("category");
const expenseRows = document.getElementById("expenseRows");
const emptyState = document.getElementById("emptyState");
const listCount = document.getElementById("listCount");
const totalNote = document.getElementById("totalNote");
const totalAmount = document.getElementById("totalAmount");
let expensesArray = [];
let currentFilter = "All";

if (localStorage.getItem("expensesData")) {
  expensesArray = JSON.parse(localStorage.getItem("expensesData"));
  render();
}

expenseForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const objectData = {
    description: descriptionData.value,
    amount: amountData.value,
    category: categoryDAta.value,
  };
  expensesArray.push(objectData);

  render();
  clearInput();

  localStorage.setItem("expensesData", JSON.stringify(expensesArray));
});

function clearInput() {
  descriptionData.value = "";
  amountData.value = "";
  categoryDAta.value = "";
}

function render() {
  let box = "";
  let total = 0;
  let shown = 0;
  for (let i = 0; i < expensesArray.length; i++) {
    if (currentFilter !== "All" && expensesArray[i].category !== currentFilter)
      continue;
    shown++;
    box += `
         <div class="expense-row">
  <div class="expense-main">
    <span class="  ${expensesArray[i].category === "Transport" ? "expense-icon transport" : expensesArray[i].category === "Bills" ? "expense-icon bills" : "expense-icon"}" aria-hidden="true">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M6 4h12v16H6zM9 8h6M9 12h6M9 16h3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </span>
    <div class="expense-title">${expensesArray[i].description}</div>
  </div>
  <div class="expense-meta">
    <span class=" ${expensesArray[i].category === "Transport" ? "category-badge transport" : expensesArray[i].category === "Bills" ? "category-badge bills" : "category-badge"} ">${expensesArray[i].category}</span>
    <span class="expense-amount">$${(+expensesArray[i].amount).toFixed(2)}</span>
    <button  onclick="deleteFunction(${i})" class="delete-btn" type="button">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M4 7h16M10 11v6m4-6v6M6 7l1 13h10l1-13M9 7V4h6v3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>
  </div>
</div>
        
        `;

    total += +expensesArray[i].amount;
  }
  totalAmount.textContent = total.toFixed(2);

  listCount.textContent = `${shown} items`;
  totalNote.textContent = `Across ${shown} expenses`;
  expenseRows.innerHTML = box;

  if (shown) {
    emptyState.classList.add("d-none");
  } else {
    emptyState.classList.remove("d-none");
  }
}

function deleteFunction(id) {
  expensesArray.splice(id, 1);
  localStorage.setItem("expensesData", JSON.stringify(expensesArray));
  render();
}

for (let i = 0; i < filterChip.length; i++) {
  filterChip[i].addEventListener("click", function () {
    currentFilter = filterChip[i].dataset.category;

    for (let j = 0; j < filterChip.length; j++) {
      filterChip[j].classList.remove("active");
    }
    filterChip[i].classList.add("active");

    render();
  });
}
