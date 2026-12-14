// SETUP //

const $ = id => document.getElementById(id);
const items = getItems();

fillCategories("category", true);


// STATISTICS //

const available = items.filter(i => i.status === "Available").length;
$("total").textContent = items.length;
$("avail").textContent = available;
$("done").textContent = items.length - available;


// ITEM CARD //

// Show the cards that match the search and filters
function render() {
  const q = $("search").value.trim().toLowerCase();
  const list = items.filter(i =>
    i.name.toLowerCase().includes(q) &&
    (!$("category").value || i.category === $("category").value) &&
    (!$("status").value || i.status === $("status").value));

  if (list.length === 0) {
    $("grid").innerHTML = "<p class='empty' style='grid-column:1/-1'>No items found.</p>";
    return;
  }

  $("grid").innerHTML = list.map(i => `
    <div class="card">
      <div class="pic">${i.photo ? `<img src="${i.photo}" alt="${esc(i.name)}">` : "No photo"}</div>
      <div class="body">
        <span class="badge ${i.status}">${i.status}</span>
        <h3>${esc(i.name)}</h3>
        <p class="meta">${esc(i.category)}<br>Found ${showDate(i.date)}<br>${esc(i.location)}</p>
        <button data-id="${i.id}" style="margin-top:8px;width:100%">View details</button>
      </div>
    </div>`).join("");
}


// DETAILS WINDOW //
// Open the details window
$("grid").addEventListener("click", e => {
  const id = e.target.dataset.id;
  if (!id) return;

  const i = items.find(x => x.id === id);
  $("details").innerHTML = `
    ${i.photo ? `<img src="${i.photo}" alt="">` : ""}
    <span class="badge ${i.status}">${i.status}</span>
    <h2 style="font-weight:500">${esc(i.name)}</h2>
    <p>${esc(i.description)}</p>
    <p class="meta" style="margin-top:8px">Reference no.: ${esc(i.id)}<br>Category: ${esc(i.category)}<br>
    Date found: ${showDate(i.date)}<br>Location: ${esc(i.location)}</p>
    <p class="meta" style="margin-top:8px"><b>How to claim:</b> ${esc(i.claim)}</p>
    <p class="notice">Think this item belongs to you? Please visit the school's Lost and Found Office and provide sufficient proof of ownership before claiming.</p>`;
  $("dlg").showModal();
});

// Close the details window
$("closeBtn").onclick = () => $("dlg").close();


// START THE PAG //
["search", "category", "status"].forEach(id => $(id).addEventListener("input", render));
render();