/* =========================================================
   appointments.js - the My Appointments page
   Shows ONLY the logged-in user's appointments and messages.
   Needs main.js loaded first (loadList, saveList, getUser,
   updateBadge and the storage keys).
   ========================================================= */


/* ---------- 1. Draw the page (body onload, and onchange of "Show") ---------- */
function showAppointments() {
    updateBadge();

    // Nobody logged in: show the "please log in" box and stop
    let user = getUser();
    if (user == null) {
        document.getElementById("login-needed").style.display = "block";
        document.getElementById("account-area").style.display = "none";
        return;
    }
    document.getElementById("login-needed").style.display = "none";
    document.getElementById("account-area").style.display = "block";
    document.getElementById("welcome").innerHTML = "Welcome back, " + user.name;

    let list = loadList(APPOINTMENTS_KEY);
    let filter = document.getElementById("status-filter").value;
    let lastRef = sessionStorage.getItem(LAST_BOOKED_KEY);
    let total = 0;
    let booked = 0;
    let cancelled = 0;
    let rows = "";

    for (let i = 0; i < list.length; i++) {
        let a = list[i];

        // Skip other people's appointments (N5 continue)
        if (a.email != user.email) {
            continue;
        }

        // Count this user's appointments for the summary boxes
        total++;
        if (a.status == "Booked") {
            booked++;
        } else {
            cancelled++;
        }

        // Skip rows that don't match the "Show" drop-down
        if (filter != "All" && a.status != filter) {
            continue;
        }

        let isNew = (a.ref == lastRef) ? " (new)" : "";                       // N5 ternary
        let statusClass = (a.status == "Booked") ? "status-booked fw-bold" : "status-cancelled fw-bold";

        // The buttons pass the appointment's position (i) in the full list
        let buttons = "";
        if (a.status == "Booked") {
            buttons += '<button type="button" class="btn btn-brand-outline btn-sm mb-1" onclick="cancelAppointment(' + i + ')">Cancel</button> ';
        }
        buttons += '<button type="button" class="btn btn-danger btn-sm mb-1" onclick="deleteAppointment(' + i + ')">Delete</button>';

        rows += "<tr>" +
                "<td><strong>" + a.ref + "</strong>" + isNew + "</td>" +
                "<td>" + a.doctor + " (" + a.department + ")<br>" +
                    a.date + ", " + a.time + "<br>" + a.visit + "</td>" +
                '<td class="' + statusClass + '">' + a.status + "</td>" +
                "<td>" + buttons + "</td>" +
                "</tr>";
    }

    document.getElementById("sum-total").innerHTML = total;
    document.getElementById("sum-booked").innerHTML = booked;
    document.getElementById("sum-cancelled").innerHTML = cancelled;

    let output = document.getElementById("appointments-output");

    if (total == 0) {
        output.innerHTML = '<p>You have no appointments yet. <a href="book.html">Book one now</a>.</p>';
    } else if (rows == "") {
        output.innerHTML = "<p>No appointments match this filter.</p>";
    } else {
        output.innerHTML =
            '<table class="data-table">' +
            "<caption>Your appointments, newest first</caption>" +
            '<thead><tr><th scope="col">Reference</th><th scope="col">Details</th><th scope="col">Status</th><th scope="col">Actions</th></tr></thead>' +
            "<tbody>" + rows + "</tbody>" +
            "</table>";
    }

    showMessages(user);
}


/* ---------- 2. Messages this user sent from the Contact page ---------- */
function showMessages(user) {
    let messages = loadList(MESSAGES_KEY);
    let rows = "";

    for (let i = 0; i < messages.length; i++) {
        if (messages[i].email == user.email) {
            rows += "<tr><td>" + messages[i].subject + "</td><td>" + messages[i].message + "</td></tr>";
        }
    }

    let output = document.getElementById("messages-output");
    if (rows == "") {
        output.innerHTML = '<p>You have not sent any messages yet. <a href="contact.html">Contact us</a>.</p>';
    } else {
        output.innerHTML =
            '<table class="data-table">' +
            "<caption>Messages you sent from the Contact page</caption>" +
            '<thead><tr><th scope="col">Subject</th><th scope="col">Message</th></tr></thead>' +
            "<tbody>" + rows + "</tbody>" +
            "</table>";
    }
}


/* ---------- 3. Cancel, delete, delete all (N6 confirm; load, change, save) ---------- */
function cancelAppointment(index) {
    let list = loadList(APPOINTMENTS_KEY);

    if (confirm("Cancel appointment " + list[index].ref + " with " + list[index].doctor + "?")) {
        list[index].status = "Cancelled";
        saveList(APPOINTMENTS_KEY, list);
        showAppointments();
    }
}

function deleteAppointment(index) {
    let list = loadList(APPOINTMENTS_KEY);

    if (confirm("Delete appointment " + list[index].ref + " permanently?")) {
        // Copy every appointment except this one into a new list (N5 for + push)
        let newList = [];
        for (let i = 0; i < list.length; i++) {
            if (i != index) {
                newList.push(list[i]);
            }
        }
        saveList(APPOINTMENTS_KEY, newList);
        showAppointments();
    }
}

// Deletes only THIS user's appointments; other people's stay
function deleteAll() {
    let user = getUser();

    if (confirm("Delete ALL your appointments? This can't be undone.")) {
        let list = loadList(APPOINTMENTS_KEY);
        let newList = [];
        for (let i = 0; i < list.length; i++) {
            if (list[i].email != user.email) {
                newList.push(list[i]);
            }
        }
        saveList(APPOINTMENTS_KEY, newList);
        showAppointments();
    }
}
