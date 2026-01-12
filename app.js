 const API_URL = "https://jsonplaceholder.typicode.com/users";
let contacts = [];

// Fetch Contacts
async function fetchContacts() {
    try {
         const res = await fetch(API_URL);
        contacts = await res.json();
        displayContacts(contacts);
    } catch (error) {
        alert("Failed to fetch contacts");
    }
}

// Display Contacts
function displayContacts(data) {
    const list = document.getElementById("contactList");
    list.innerHTML = "";

    data.forEach(contact => {
        const li = document.createElement("li");
        li.innerHTML = `
            <strong>${contact.name}</strong> - ${contact.phone}
            <button class="delete" onclick="deleteContact(${contact.id})">Delete</button>
        `;
        list.appendChild(li);
    });
}

// Add Contact
async function addContact() {
    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;

    if (!name || !phone) {
        alert("Please enter name and phone number");
        return;
    }

    const newContact = { name, phone };

    try {
        const res = await fetch(API_URL, {
            method: "POST",
            body: JSON.stringify(newContact),
            headers: { "Content-Type": "application/json" }
        });

        const data = await res.json();
        contacts.push(data);
        displayContacts(contacts);

        document.getElementById("name").value = "";
        document.getElementById("phone").value = "";
    } catch {
        alert("Error adding contact");
    }
}

// Delete Contact
function deleteContact(id) {
    contacts = contacts.filter(contact => contact.id !== id);
  
        contacts.pop(id);
    displayContacts(contacts);
}

// Search Contact
function searchContact() {
    const searchValue = document.getElementById("search").value.toLowerCase();

    const filtered = contacts.filter(contact =>
        contact.name.toLowerCase().includes(searchValue) ||
        contact.phone.includes(searchValue)
    );

    displayContacts(filtered);
}

// Load on start
fetchContacts();
