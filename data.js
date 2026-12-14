// SETTINGS //

// >>> CHANGE THIS PASSWORD <<<  (only officers should know it)
const ADMIN_PASSWORD = "admin123";

const CATEGORIES = [
  "Electronics",
  "Bags",
  "Clothing",
  "School Supplies",
  "Water Bottles",
  "Wallets & IDs",
  "Keys",
  "Other"
];


// STORAGE //

// Items are saved in this browser's localStorage under the name "findit_items".
function getItems() {
  return JSON.parse(localStorage.getItem("findit_items") || "[]");
}

function saveItems(items) {
  try {
    localStorage.setItem("findit_items", JSON.stringify(items));
    return true;
  } catch (e) {
    alert("Storage is full. Delete some old items or use smaller photos.");
    return false;
  }
}


// HELPER FUNCTIONS //

// Make text safe to put inside HTML
function esc(text) {
  const d = document.createElement("div");
  d.textContent = text || "";
  return d.innerHTML;
}

// Format a date for display
function showDate(d) {
  return new Date(d + "T00:00:00").toLocaleDateString("en-PH", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}

// Fill a dropdown with the categories
function fillCategories(selectId, withAll) {
  const sel = document.getElementById(selectId);
  sel.innerHTML = (withAll ? "<option value=''>All categories</option>" : "") +
    CATEGORIES.map(c => "<option>" + c + "</option>").join("");
}