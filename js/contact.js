/* =========================================================
   contact.js - the "Send us a message" form on contact.html
   Follows the N6 Contact Us pattern. Needs main.js first.
   ========================================================= */

// onload of contact.html: if someone is logged in, fill in their name and email
function startContact() {
    updateBadge();

    let user = getUser();
    if (user != null) {
        document.getElementById("c-name").value = user.name;
        document.getElementById("c-email").value = user.email;
    }
}

function sendMessage() {
    // Step 1: get each value
    let name = document.getElementById("c-name").value.trim();
    let email = document.getElementById("c-email").value.trim();
    let subject = document.getElementById("c-subject").value;
    let message = document.getElementById("c-message").value.trim();

    // Step 2: check each one
    let errors = "";
    if (name == "") {
        errors += "Please enter your name.<br>";
    }
    if (email == "") {
        errors += "Please enter your email.<br>";
    }
    if (subject == "") {
        errors += "Please choose a subject.<br>";
    }
    if (message.length < 10) {
        errors += "Please write a message of at least 10 characters.<br>";
    }

    // Step 3: if something is wrong, show it and stop
    let errorBox = document.getElementById("c-errors");
    let successBox = document.getElementById("c-success");
    if (errors != "") {
        errorBox.innerHTML = errors;
        errorBox.style.display = "block";
        successBox.style.display = "none";
        return;
    }
    errorBox.style.display = "none";

    // Step 4: save the message (load, change, save) and say thank you
    let list = loadList(MESSAGES_KEY);
    list.push({ name: name, email: email, subject: subject, message: message });   // email links it to the account
    saveList(MESSAGES_KEY, list);

    successBox.innerHTML = "Thank you, " + name + ". We've received your message and will reply within 1 working day.";
    successBox.style.display = "block";

    // Empty the subject and message (name and email stay for the next message)
    document.getElementById("c-subject").value = "";
    document.getElementById("c-message").value = "";
}
