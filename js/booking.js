/* =========================================================
   booking.js - the booking form on book.html
   Needs main.js loaded first (DOCTOR_LIST, DEPARTMENTS,
   loadList, saveList, updateBadge and the storage keys).
   ========================================================= */


/* ---------- 1. When the page loads (body onload) ---------- */
function startBooking() {
    updateBadge();

    // You must be logged in to book (N5 if)
    let user = getUser();
    if (user == null) {
        document.getElementById("booking-form").style.display = "none";
        document.getElementById("b-login-needed").style.display = "block";
        return;
    }

    // Fill in the details from the account (email can't be changed: readonly)
    document.getElementById("b-name").value = user.name;
    document.getElementById("b-email").value = user.email;
    document.getElementById("b-phone").value = user.phone;

    fillDepartments();
    applyPreselect();
}


/* ---------- 2. Fill the drop-down lists (N5 for loop, N6 innerHTML) ---------- */
function fillDepartments() {
    let html = '<option value="">Choose a department</option>';

    for (let i = 0; i < DEPARTMENTS.length; i++) {
        html += '<option value="' + DEPARTMENTS[i] + '">' + DEPARTMENTS[i] + '</option>';
    }

    document.getElementById("b-dept").innerHTML = html;
}

// Runs when the department changes (onchange): only that department's doctors
function fillDoctors() {
    let dept = document.getElementById("b-dept").value;

    if (dept == "") {
        document.getElementById("b-doctor").innerHTML = '<option value="">Choose a department first</option>';
        return;
    }

    let html = '<option value="">Choose a doctor</option>';
    for (let i = 0; i < DOCTOR_LIST.length; i++) {
        if (DOCTOR_LIST[i].dept == dept) {
            html += '<option value="' + DOCTOR_LIST[i].name + '">' + DOCTOR_LIST[i].name + '</option>';
        }
    }
    document.getElementById("b-doctor").innerHTML = html;
}


/* ---------- 3. Doctor chosen on another page ---------- */
// main.js saved { dept, doctor } in sessionStorage when a "Book" button was clicked.
function applyPreselect() {
    let text = sessionStorage.getItem(PRESELECT_KEY);
    if (text == null) {
        return;                                  // nothing was chosen
    }

    let choice = JSON.parse(text);
    sessionStorage.removeItem(PRESELECT_KEY);    // only use it once

    document.getElementById("b-dept").value = choice.dept;
    fillDoctors();
    if (choice.doctor != "") {
        document.getElementById("b-doctor").value = choice.doctor;
    }
}


/* ---------- 4. Letter counter under "Reason for visit" (onkeyup) ---------- */
function countLetters() {
    let length = document.getElementById("b-message").value.length;
    document.getElementById("b-count").innerHTML = length + " / 300";
}


/* ---------- 5. Book the appointment (N6 validation: get, check, stop, use) ---------- */
function bookAppointment() {
    // Step 1: get each value (.trim() removes spaces at the ends)
    let name = document.getElementById("b-name").value.trim();
    let email = document.getElementById("b-email").value.trim();
    let phone = document.getElementById("b-phone").value.trim();
    let date = document.getElementById("b-date").value;
    let dept = document.getElementById("b-dept").value;
    let doctor = document.getElementById("b-doctor").value;
    let time = document.getElementById("b-time").value;
    let visit = document.getElementById("b-visit").value;
    let message = document.getElementById("b-message").value.trim();

    // Step 2: check each one with if, and collect the problems
    let errors = "";

    if (name == "") {
        errors += "Please enter your full name.<br>";
    }
    if (email == "") {
        errors += "Please enter your email.<br>";
    }
    if (phone == "") {
        errors += "Please enter your phone number.<br>";
    } else if (phone.length < 10) {
        errors += "Your phone number looks too short.<br>";
    }
    if (date == "") {
        errors += "Please choose a date.<br>";
    }
    if (dept == "") {
        errors += "Please choose a department.<br>";
    }
    if (doctor == "") {
        errors += "Please choose a doctor.<br>";
    }
    if (time == "") {
        errors += "Please choose a time of day.<br>";
    }
    if (visit == "") {
        errors += "Please say if this is your first visit.<br>";
    }

    // The same doctor can't be booked twice for the same date and time
    let list = loadList(APPOINTMENTS_KEY);
    for (let i = 0; i < list.length; i++) {
        if (list[i].doctor == doctor && list[i].date == date && list[i].time == time && list[i].status == "Booked") {
            errors += doctor + " is already booked then. Please pick another time or day.<br>";
        }
    }

    // Step 3: if something is wrong, show the problems and stop
    let errorBox = document.getElementById("b-errors");
    if (errors != "") {
        errorBox.innerHTML = errors;
        errorBox.style.display = "block";
        return;
    }
    errorBox.style.display = "none";

    // Step 4: use the data - make a reference like CW-1001 and save the booking
    let next = localStorage.getItem(NEXT_REF_KEY);
    if (next == null) {
        next = 1001;
    } else {
        next = Number(next);                     // N4: storage gives a string
    }
    let ref = "CW-" + next;
    localStorage.setItem(NEXT_REF_KEY, next + 1);

    let appointment = {
        ref: ref,
        name: name,
        email: email,
        phone: phone,
        date: date,
        department: dept,
        doctor: doctor,
        time: time,
        visit: visit,
        message: message,
        status: "Booked"
    };

    list.unshift(appointment);                   // newest first (N5 unshift)
    saveList(APPOINTMENTS_KEY, list);

    sessionStorage.setItem(LAST_BOOKED_KEY, ref);

    // Hide the form, show the success message
    document.getElementById("booking-form").style.display = "none";
    document.getElementById("b-success-text").innerHTML =
        "Thank you, " + name + ". You are booked with " + doctor + " on " + date +
        ", " + time + ". Your reference is <strong>" + ref + "</strong>.";
    document.getElementById("b-success").style.display = "block";

    updateBadge();
}
