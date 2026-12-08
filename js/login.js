/* =========================================================
   login.js - log in, create an account, log out (login.html)
   Needs main.js loaded first (loadList, saveList, getUser,
   updateBadge, USERS_KEY, USER_KEY).

   Accounts:   localStorage "cw-users" - a list of
               { name, email, phone, password }
   Logged in:  sessionStorage "cw-user" - { name, email, phone }
               (never the password), gone when the tab closes.

   N6: this is practice only. A real site checks passwords on
   a server, because anyone can read JavaScript and storage with F12.
   ========================================================= */


/* ---------- 1. When the page loads (body onload) ---------- */
function startLogin() {
    // Add a demo account the first time, so the site can be tried straight away
    let users = loadList(USERS_KEY);
    if (users.length == 0) {
        users.push({ name: "Demo Patient", email: "demo@carewell.example", phone: "07000 000000", password: "demo123" });
        saveList(USERS_KEY, users);
    }

    showAccountState();
}


/* ---------- 2. Show the forms, or the "logged in" box ---------- */
function showAccountState() {
    updateBadge();
    let user = getUser();

    if (user == null) {
        document.getElementById("login-forms").style.display = "";          // "" = back to Bootstrap's own style for .row
        document.getElementById("logged-in-box").style.display = "none";
    } else {
        document.getElementById("login-forms").style.display = "none";
        document.getElementById("logged-in-text").innerHTML = "You're logged in as " + user.name;
        document.getElementById("logged-in-box").style.display = "block";
    }
}


/* ---------- 3. Save who is logged in (no password) ---------- */
function startSession(account) {
    let user = { name: account.name, email: account.email, phone: account.phone };
    sessionStorage.setItem(USER_KEY, JSON.stringify(user));
}


/* ---------- 4. Log in (N6 login check: both must match with &&) ---------- */
function login() {
    let email = document.getElementById("l-email").value.trim();
    let password = document.getElementById("l-password").value;
    let errorBox = document.getElementById("l-errors");

    if (email == "" || password == "") {
        errorBox.innerHTML = "Please enter your email and password.";
        errorBox.style.display = "block";
        return;
    }

    // Look through every account for one where BOTH match
    let users = loadList(USERS_KEY);
    for (let i = 0; i < users.length; i++) {
        if (users[i].email == email && users[i].password == password) {
            startSession(users[i]);
            errorBox.style.display = "none";
            showAccountState();
            return;                                // found: stop here
        }
    }

    // The loop finished without finding a match
    errorBox.innerHTML = "Wrong email or password.";
    errorBox.style.display = "block";
}


/* ---------- 5. Create an account (N6 validation: get, check, stop, use) ---------- */
function register() {
    // Step 1: get each value
    let name = document.getElementById("r-name").value.trim();
    let email = document.getElementById("r-email").value.trim();
    let phone = document.getElementById("r-phone").value.trim();
    let password = document.getElementById("r-password").value;
    let confirmPassword = document.getElementById("r-confirm").value;

    // Step 2: check each one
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
    if (password.length < 6) {
        errors += "Your password needs at least 6 characters.<br>";
    }
    if (password != confirmPassword) {
        errors += "The two passwords don't match.<br>";
    }

    // The email must not belong to another account already
    let users = loadList(USERS_KEY);
    for (let i = 0; i < users.length; i++) {
        if (users[i].email == email) {
            errors += "There is already an account with this email. Please log in instead.<br>";
        }
    }

    // Step 3: if something is wrong, show it and stop
    let errorBox = document.getElementById("r-errors");
    if (errors != "") {
        errorBox.innerHTML = errors;
        errorBox.style.display = "block";
        return;
    }
    errorBox.style.display = "none";

    // Step 4: save the new account (load, change, save) and log them in
    let account = { name: name, email: email, phone: phone, password: password };
    users.push(account);
    saveList(USERS_KEY, users);

    startSession(account);
    showAccountState();
}


/* ---------- 6. Log out ---------- */
function logout() {
    sessionStorage.removeItem(USER_KEY);
    document.getElementById("l-password").value = "";
    showAccountState();
}
