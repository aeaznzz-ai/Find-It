// SETUP//
const $ = id => document.getElementById(id);
let items = getItems();
let editingId = null;

fillCategories("category", false);


// LOGIN AND LOGOUT //
function showDashboard() {
  $("loginBox").hidden = true;
  $("dashboard").hidden = false;
  $("logoutBtn").hidden = false;
  render();
}

$("loginForm").onsubmit = e => {
  e.preventDefault();
  if ($("password").value === ADMIN_PASSWORD) {
    sessionStorage.setItem("officer", "yes");
    showDashboard();
  } else {
    $("loginError").textContent = "Wrong password. Try again.";
  }
};

$("logoutBtn").onclick = () => {
  sessionStorage.removeItem("officer");
  location.reload();
};


// DISPLAY THE DASHBOARD //
function render() {
  // Summary counts
  $("n1").textContent = items.length;
  $("n2").textContent = items.filter(i => i.status === "Available").length;
  $("n3").textContent = items.filter(i => i.status === "Claimed").length;
  $("n4").textContent = items.filter(i => i.status === "Returned").length;

  // Table rows
  $("rows").innerHTML = items.length ? items.map(i => `<tr>
    <td>${esc(i.id)}</td><td>${esc(i.name)}</td><td>${esc(i.category)}</td>
    <td>${showDate(i.date)}</td><td>${esc(i.location)}</td>
    <td><select data-status="${i.id}">
      ${["Available", "Claimed", "Returned"].map(s => `<option ${s === i.status ? "selected" : ""}>${s}</option>`).join("")}
    </select></td>
    <td><button class="light" data-edit="${i.id}">Edit</button>
        <button class="red" data-del="${i.id}">Delete</button></td>
  </tr>`).join("") : "<tr><td colspan='7'>No announcements yet. Add one above.</td></tr>";
}


// ADD AND EDIT FORM //

// Make the photo small so it fits in storage
function shrinkPhoto(file) {
  return new Promise(resolve => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 600 / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.7));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

// Save (add or edit)
$("itemForm").onsubmit = async e => {
  e.preventDefault();
  const file = $("photo").files[0];
  const photo = file ? await shrinkPhoto(file) : null;

  const data = {
    name: $("name").value.trim(),
    category: $("category").value,
    description: $("description").value.trim(),
    date: $("date").value,
    location: $("location").value.trim(),
    claim: $("claim").value.trim() || "Visit the school Lost and Found Office and bring your school ID.",
    status: $("itemStatus").value
  };

  if (editingId) {
    const old = items.find(i => i.id === editingId);
    Object.assign(old, data);
    if (photo) old.photo = photo;
  } else {
    items.unshift({ id: "FI-" + Date.now().toString(36).toUpperCase(), photo: photo, posted: new Date().toISOString(), ...data });
  }
  if (saveItems(items)) {
    resetForm();
    render();
  }
};

// Clear the form and go back to "Add" mode
function resetForm() {
  editingId = null;
  $("itemForm").reset();
  $("formTitle").textContent = "Add announcement";
  $("cancelEdit").hidden = true;
}
$("cancelEdit").onclick = resetForm;


//TABLE ACTIONS//

// Change status
$("rows").addEventListener("change", e => {
  const id = e.target.dataset.status;
  if (!id) return;
  items.find(i => i.id === id).status = e.target.value;
  saveItems(items);
  render();
});

// Edit and delete
$("rows").addEventListener("click", e => {
  const editId = e.target.dataset.edit, delId = e.target.dataset.del;

  if (delId) {
    const item = items.find(i => i.id === delId);
    if (confirm('Delete "' + item.name + '"? This cannot be undone.')) {
      items = items.filter(i => i.id !== delId);
      saveItems(items);
      render();
    }
  }

  if (editId) {
    const i = items.find(x => x.id === editId);
    editingId = i.id;
    $("name").value = i.name;
    $("category").value = i.category;
    $("description").value = i.description;
    $("date").value = i.date;
    $("location").value = i.location;
    $("claim").value = i.claim;
    $("itemStatus").value = i.status;
    $("formTitle").textContent = "Edit announcement (" + i.id + ")";
    $("cancelEdit").hidden = false;
    $("name").scrollIntoView();
  }
});


// START THE PAGE //
if (sessionStorage.getItem("officer") === "yes") showDashboard();