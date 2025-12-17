var contacts = [];

function saveContacts() {
  localStorage.setItem("contacts", JSON.stringify(contacts));
}

var localstr = localStorage.getItem("contacts");
if (localstr) {
  contacts = JSON.parse(localstr);
}

function isFavourite() {
  var container = document.getElementById("fav-cont");
  if (!container) return;

  var storedContacts = localStorage.getItem("contacts");
  var contacts = JSON.parse(storedContacts) || [];

  container.innerHTML = "";

  if (contacts.length === 0) {
    container.innerHTML = `
      <p class="text-secondary fw-bold text-center">No favorites yet</p>
    `;
    return;
  }

  var hasFavourite = false;

  for (var i = 0; i < contacts.length; i++) {
    if (contacts[i].is_favorite === true) {
      hasFavourite = true;

      var initials = contacts[i].name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2);

      container.innerHTML += `
        <div class="the-fa-contact p-1 rounded-2 d-flex flex-wrap">
          <div class="contact-avatar-lg flex-shrink-0 me-3">
            <span class="fw-bold">${initials}</span>
          </div>
          <div class="his-info d-flex flex-wrap flex-column">
            <span>${contacts[i].name}</span>
            <span class="text-secondary">${contacts[i].phone}</span>
          </div>
          <div class="phone-butt ms-auto">
            <i class="fa-solid my-icon1 fa-phone fa-sm" style="color:#ff2157;"></i>
          </div>
        </div>
      `;
    }
  }

  if (!hasFavourite) {
    container.innerHTML = `
      <p class="text-secondary fw-bold text-center">No favorites yet</p>
    `;
  }
}

function isEmergency() {
  var container = document.getElementById("em-cont");
  if (!container) return;

  var storedContacts = localStorage.getItem("contacts");
  var contacts = JSON.parse(storedContacts) || [];

  container.innerHTML = "";

  if (contacts.length === 0) {
    container.innerHTML = `
      <p class="text-secondary fw-bold text-center">No Emergency yet</p>
    `;
    return;
  }

  var hasEmergency = false;

  for (var i = 0; i < contacts.length; i++) {
    if (contacts[i].is_emergency === true) {
      hasEmergency = true;

      var initials = contacts[i].name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2);

      container.innerHTML += `
        <div class="the-em-contact p-1 rounded-2 d-flex flex-wrap">
          <div class="contact-avatar-lg flex-shrink-0 me-3">
            <span class="fw-bold">${initials}</span>
          </div>
          <div class="his-info d-flex flex-wrap flex-column">
            <span>${contacts[i].name}</span>
            <span class="text-secondary">${contacts[i].phone}</span>
          </div>
          <div class="phone-butt ms-auto">
            <i class="fa-solid my-icon1 fa-phone fa-sm" style="color:#ff2157;"></i>
          </div>
        </div>
      `;
    }
  }

  if (!hasEmergency) {
    container.innerHTML = `
      <p class="text-secondary fw-bold text-center">No Emergency yet</p>
    `;
  }
}

function addContact() {
  var htmlCode = `
    <div class="text-start">

      <label class="form-label">Full Name <span class="text-danger">*</span></label>
      <input type="text" id="userName" class="form-control mb-2">

      <label class="form-label">Phone number <span class="text-danger">*</span></label>
      <input type="text" id="userPhone" class="form-control mb-2">

      <label class="form-label">Email address <span class="text-danger">*</span></label>
      <input type="email" id="userEmail" class="form-control mb-2">

      <label class="form-label">Address <span class="text-danger">*</span></label>
      <input type="text" id="userAddress" class="form-control mb-2">

      <label class="form-label">Group <span class="text-danger">*</span></label>
      <select id="group" class="form-select mb-3">
        <option selected disabled hidden>Open this select menu</option>
        <option value="Family">Family</option>
        <option value="Friends">Friends</option>
        <option value="Work">Work</option>
        <option value="School">School</option>
        <option value="Other">Other</option>
      </select>

      <label class="form-label">Notes</label>
      <textarea id="userNotes" class="form-control mb-3" rows="3"></textarea>

      <div class="form-check mb-2">
        <input class="form-check-input" id="isFavorite" type="checkbox">
        <label class="form-check-label">
          <i class="fa-regular fa-star"></i> Favourite
        </label>
      </div>

      <div class="form-check">
        <input class="form-check-input" id="isEmergency" type="checkbox">
        <label class="form-check-label">
          <i class="fa-regular fa-heart"></i> Emergency
        </label>
      </div>

    </div>
  `;

  Swal.fire({
    title: "Add Contact",
    html: htmlCode,
    showCancelButton: true,
    confirmButtonText: "Save",
    cancelButtonText: "Cancel",
    focusConfirm: false,
    preConfirm: () => {
      var userName = document.getElementById("userName").value.trim();
      var userPhone = document.getElementById("userPhone").value.trim();
      var userEmail = document.getElementById("userEmail").value.trim();
      var userAddress = document.getElementById("userAddress").value.trim();
      var group = document.getElementById("group").value;
      var userNotes = document.getElementById("userNotes").value.trim();
      var isFavorite = document.getElementById("isFavorite").checked;
      var isEmergency = document.getElementById("isEmergency").checked;

      var exists = false;

      if (contacts.length > 0) {
        for (var i = 0; i < contacts.length; i++) {
          if (contacts[i].phone === userPhone) {
            exists = true;
            break;
          }
        }
      }

      if (
        !userName ||
        !userPhone ||
        !userEmail ||
        !userAddress ||
        group === "Open this select menu"
      ) {
        Swal.showValidationMessage("Please fill all required fields");
        return false;
      } else if (exists) {
        Swal.showValidationMessage("Phone number already exists");
        return false;
      } else {
        var thisContact = {
          name: userName,
          phone: userPhone,
          email: userEmail,
          address: userAddress,
          group: group,
          notes: userNotes,
          is_favorite: isFavorite,
          is_emergency: isEmergency,
        };

        contacts.push(thisContact);
        saveContacts();
        display(contacts);

        return true;
      }
    },
  });
}

function deleteContact(i) {
    for(var j = 0 ; j < contacts.length ; j++){
        if(Number(contacts[j].phone )=== i){
            contacts.splice(j,1);
            saveContacts();
            display(contacts);
            break;
        }
    }



}



function toggleFavorite(i){
    for (var j = 0; j < contacts.length; j++) {
        if (Number(contacts[j].phone )=== i) {
            contacts[j].is_favorite = !contacts[j].is_favorite;
            saveContacts();
            display(contacts);

            break;
        }
    }
}

function toggleEmergency(i){
    for (var j = 0; j < contacts.length; j++) {
        if (Number(contacts[j].phone )=== i) {
            contacts[j].is_emergency = !contacts[j].is_emergency;
            saveContacts();
            display(contacts);

            break;
        }
    }
}

function editContact(oldPhone) {

  var contactIndex = -1;

  for (var i = 0; i < contacts.length; i++) {
    if (Number(contacts[i].phone) === oldPhone) {
      contactIndex = i;
      break;
    }
  }

  if (contactIndex === -1) return;

  var contact = contacts[contactIndex];

  var htmlCode = `
    <div class="text-start">

      <label class="form-label">Full Name *</label>
      <input type="text" id="userName" class="form-control mb-2" value="${contact.name}">

      <label class="form-label">Phone number *</label>
      <input type="text" id="userPhone" class="form-control mb-2" value="${contact.phone}">

      <label class="form-label">Email *</label>
      <input type="email" id="userEmail" class="form-control mb-2" value="${contact.email}">

      <label class="form-label">Address *</label>
      <input type="text" id="userAddress" class="form-control mb-2" value="${contact.address}">

      <label class="form-label">Group *</label>
      <select id="group" class="form-select mb-3">
        <option value="Family">Family</option>
        <option value="Friends">Friends</option>
        <option value="Work">Work</option>
        <option value="School">School</option>
        <option value="Other">Other</option>
      </select>

      <label class="form-label">Notes</label>
      <textarea id="userNotes" class="form-control mb-3">${contact.notes}</textarea>

      <div class="form-check mb-2">
        <input class="form-check-input" id="isFavorite" type="checkbox" ${contact.is_favorite ? "checked" : ""}>
        <label class="form-check-label">Favourite</label>
      </div>

      <div class="form-check">
        <input class="form-check-input" id="isEmergency" type="checkbox" ${contact.is_emergency ? "checked" : ""}>
        <label class="form-check-label">Emergency</label>
      </div>

    </div>
  `;

  Swal.fire({
    title: "Edit Contact",
    html: htmlCode,
    showCancelButton: true,
    confirmButtonText: "Save",
    focusConfirm: false,
    didOpen: () => {
      document.getElementById("group").value = contact.group;
    },
    preConfirm: () => {

      var newPhone = document.getElementById("userPhone").value.trim();

      contacts[contactIndex] = {
        name: document.getElementById("userName").value.trim(),
        phone: newPhone,
        email: document.getElementById("userEmail").value.trim(),
        address: document.getElementById("userAddress").value.trim(),
        group: document.getElementById("group").value,
        notes: document.getElementById("userNotes").value.trim(),
        is_favorite: document.getElementById("isFavorite").checked,
        is_emergency: document.getElementById("isEmergency").checked,
      };

      saveContacts();
      display(contacts);

      return true;
    },
  });
}


function display(list) {

  var container = document.getElementById("cardContainer");
  container.innerHTML = "";

  for (var i = 0; i < list.length; i++) {
    var contact = list[i];
    var initials = contact.name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .slice(0, 2);

    container.innerHTML += `
      <div class="card col-lg-5 col-md-12 col-sm-12 shadow-sm border-0 rounded-4 p-3 mb-3">
        <div class="d-flex align-items-center pb-3">
          <div class="contact-avatar-lg flex-shrink-0 me-3">
            <span class="fw-bold">${initials}</span>
          </div>
          <div class="flex-grow-1">
            <h5 class="fw-bold mb-0">${contact.name}</h5>
            <div class="d-flex align-items-center text-secondary small-font mt-1">
              <i class="fa-solid fa-phone me-2 text-primary"></i>
              <span class="fw-medium">${contact.phone}</span>
            </div>
          </div>
        </div>

        <div class="card-body px-0 pt-3 pb-2">
          <div class="d-flex align-items-center mb-2">
            <i class="fa-solid fa-envelope me-3 text-secondary"></i>
            <span class="small-font text-secondary">${contact.email}</span>
          </div>

          <div class="d-flex align-items-center mb-3">
            <i class="fa-solid fa-location-dot me-3 text-success"></i>
            <span class="small-font text-secondary">${contact.address}</span>
          </div>

          <span class="badge bg-light text-dark fw-bold rounded-pill p-2 px-3">
            ${contact.group}
          </span>
        </div>

        <div class="d-flex justify-content-between align-items-center pt-3 border-top">
          <div class="d-flex gap-2">
            <button class="btn btn-sm action-btn-green rounded-3">
              <i class="fa-solid fa-phone"></i>
            </button>
            <button class="btn btn-sm action-btn-purple rounded-3">
              <i class="fa-solid fa-envelope"></i>
            </button>
          </div>

          <div class="d-flex gap-1 justify-content-end">
  <button class="btn btn-sm p-1" onclick="toggleFavorite(${Number(contact.phone)})" title="Favorite">
    <i class="fa-${
      contact.is_favorite ? "solid" : "regular"
    } fa-star contact-action-icon"></i>
  </button>
  <button class="btn btn-sm p-1" onclick="toggleEmergency(${Number(contact.phone)})" title="Emergency">
    <i class="fa-${
      contact.is_emergency ? "solid" : "regular"
    } fa-heart contact-action-icon" ${
      contact.is_emergency ? 'style="color:#ef4444"' : ""
    }></i>
  </button>
  <button class="btn btn-sm p-1" onclick="editContact(${Number(contact.phone)})" title="Edit">
    <i class="fa-solid fa-pen contact-action-icon"></i>
  </button>
  <button class="btn btn-sm p-1" onclick="deleteContact(${Number(contact.phone)})" title="Delete">
    <i class="fa-solid fa-trash contact-action-icon text-danger"></i>
  </button>
</div>

        </div>
      </div>
    `;
    isFavourite();
    isEmergency();
  }
}


function searchContacts(value) {
  var keyword = value.toLowerCase().trim();

  if (keyword === "") {
    display(contacts);
    return;
  }

  var filtered = [];

  for (var i = 0; i < contacts.length; i++) {
    var c = contacts[i];

    if (
      c.name.toLowerCase().includes(keyword) ||
      c.email.toLowerCase().includes(keyword) ||
      c.group.toLowerCase().includes(keyword)
    ) {
      filtered.push(c);
    }
  }

  display(filtered);
}


display(contacts);

isFavourite();
isEmergency();
