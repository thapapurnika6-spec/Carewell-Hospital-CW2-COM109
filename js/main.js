/* =========================================================
   main.js - code shared by every page
   Loaded on every page, BEFORE booking.js, contact.js and
   appointments.js, because they use these lists and functions.
   ========================================================= */


/* ---------- 1. Storage keys (N6 localStorage / sessionStorage) ---------- */
let APPOINTMENTS_KEY = "cw-appointments";   // localStorage: every booking
let NEXT_REF_KEY = "cw-next-ref";           // localStorage: next reference number
let MESSAGES_KEY = "cw-messages";           // localStorage: contact form messages
let USERS_KEY = "cw-users";                 // localStorage: every account
let USER_KEY = "cw-user";                   // sessionStorage: who is logged in (never the password)
let PRESELECT_KEY = "cw-preselect";         // sessionStorage: doctor chosen on another page
let LAST_BOOKED_KEY = "cw-last-booked";     // sessionStorage: newest booking's reference
let DOCTOR_FILTER_KEY = "cw-doctor-filter"; // sessionStorage: last department filter
let BLOG_FILTER_KEY = "cw-blog-filter";     // sessionStorage: last blog topic filter


/* ---------- 2. Lists (N5 arrays; each item is an object, N4) ---------- */
// The order matches the order of the profiles on doctors.html.
// "id" is the id of that doctor's profile on the page.
let DOCTOR_LIST = [
    { id: "sarah-mitchell", name: "Dr Sarah Mitchell", dept: "General Medicine" },
    { id: "tom-hughes",     name: "Dr Tom Hughes",     dept: "General Medicine" },
    { id: "arjun-patel",    name: "Dr Arjun Patel",    dept: "Cardiology" },
    { id: "grace-okafor",   name: "Dr Grace Okafor",   dept: "Paediatrics" },
    { id: "james-turner",   name: "Dr James Turner",   dept: "Orthopaedics" },
    { id: "daniel-lee",     name: "Dr Daniel Lee",     dept: "Neurology" },
    { id: "elena-rossi",    name: "Dr Elena Rossi",    dept: "Dentistry" },
    { id: "omar-haddad",    name: "Dr Omar Haddad",    dept: "General Surgery" }
];

// Same order as the filter buttons on doctors.html (button 0 is "All")
let DEPARTMENTS = ["General Medicine", "Cardiology", "Paediatrics", "Orthopaedics",
                   "Neurology", "Dentistry", "General Surgery"];

// The order matches the articles on blog.html; "id" is each article's id
let BLOG_LIST = [
    { id: "flu-season",      topic: "Prevention" },
    { id: "blood-pressure",  topic: "Heart health" },
    { id: "sports-injuries", topic: "Fitness" },
    { id: "healthy-eating",  topic: "Nutrition" },
    { id: "stress",          topic: "Wellbeing" },
    { id: "medicines",       topic: "Medicines" }
];

// Same order as the topic buttons on blog.html (button 0 is "All")
let TOPICS = ["Prevention", "Heart health", "Fitness", "Nutrition", "Wellbeing", "Medicines"];


/* ---------- 3. Load and save a list (N6: strings only, so use JSON) ---------- */
function loadList(key) {
    let text = localStorage.getItem(key);   // null if nothing is saved yet
    if (text == null) {
        return [];
    }
    return JSON.parse(text);
}

function saveList(key, list) {
    localStorage.setItem(key, JSON.stringify(list));
}


/* ---------- 4. Who is logged in ---------- */
// Returns the logged-in user { name, email, phone }, or null if nobody is.
function getUser() {
    let text = sessionStorage.getItem(USER_KEY);
    if (text == null) {
        return null;
    }
    return JSON.parse(text);
}


/* ---------- 5. Menu: "Log in" / "Hi, name" and the number of bookings ---------- */
// Called by onload on every page (N4 events), directly or from a start function
function updateBadge() {
    let user = getUser();
    let booked = 0;

    if (user == null) {
        document.getElementById("account-link").innerHTML = "Log in";
    } else {
        document.getElementById("account-link").innerHTML = "Hi, " + user.name;

        // Count only this user's booked appointments
        let list = loadList(APPOINTMENTS_KEY);
        for (let i = 0; i < list.length; i++) {
            if (list[i].email == user.email && list[i].status == "Booked") {
                booked++;
            }
        }
    }

    document.getElementById("appt-count").innerHTML = booked;
}


/* ---------- 6. "Book" buttons on other pages ---------- */
// The button is a normal link to book.html. Its onclick runs first and saves
// the department and doctor, so booking.js can fill them in on the next page.
function chooseDoctor(dept, doctor) {
    let choice = { dept: dept, doctor: doctor };
    sessionStorage.setItem(PRESELECT_KEY, JSON.stringify(choice));
}


/* ---------- 7. Show or hide a box (N6 .style, N2 display) ---------- */
// Used by "Learn more" on the About page and by every FAQ question.
function toggleBox(boxId) {
    let box = document.getElementById(boxId);

    if (box.style.display == "block") {
        box.style.display = "none";
    } else {
        box.style.display = "block";
    }
}


/* ---------- 8. Mark the chosen filter button ---------- */
// prefix is "filter-" (doctors) or "topic-" (blog); total = number of buttons
function markButton(prefix, chosen, total) {
    for (let i = 0; i < total; i++) {
        let button = document.getElementById(prefix + i);
        if (i == chosen) {
            button.style.border = "3px solid #2c3e50";   // thick dark border on the chosen button
        } else {
            button.style.border = "";                    // "" removes the change, so style.css applies again
        }
    }
}


/* ---------- 9. Doctors page: department filter ---------- */
function filterDoctors(dept, buttonNumber) {
    let shown = 0;

    for (let i = 0; i < DOCTOR_LIST.length; i++) {
        let profile = document.getElementById(DOCTOR_LIST[i].id);

        if (dept == "All" || DOCTOR_LIST[i].dept == dept) {
            profile.style.display = "block";
            shown++;
        } else {
            profile.style.display = "none";
        }
    }

    markButton("filter-", buttonNumber, DEPARTMENTS.length + 1);

    let word = (shown == 1) ? " doctor" : " doctors";     // N5 ternary
    document.getElementById("doctor-count").innerHTML = "Showing " + shown + word;

    // Remember the choice for this tab (N6 sessionStorage)
    sessionStorage.setItem(DOCTOR_FILTER_KEY, JSON.stringify({ dept: dept, button: buttonNumber }));
}

// onload of doctors.html
function startDoctors() {
    updateBadge();

    let saved = sessionStorage.getItem(DOCTOR_FILTER_KEY);
    if (saved == null) {
        filterDoctors("All", 0);
    } else {
        let choice = JSON.parse(saved);
        filterDoctors(choice.dept, choice.button);
    }
}


/* ---------- 10. Blog page: topic filter ---------- */
function filterBlog(topic, buttonNumber) {
    for (let i = 0; i < BLOG_LIST.length; i++) {
        let article = document.getElementById(BLOG_LIST[i].id);

        if (topic == "All" || BLOG_LIST[i].topic == topic) {
            article.style.display = "block";
        } else {
            article.style.display = "none";
        }
    }

    markButton("topic-", buttonNumber, TOPICS.length + 1);
    sessionStorage.setItem(BLOG_FILTER_KEY, JSON.stringify({ topic: topic, button: buttonNumber }));
}

// onload of blog.html
function startBlog() {
    updateBadge();

    let saved = sessionStorage.getItem(BLOG_FILTER_KEY);
    if (saved == null) {
        filterBlog("All", 0);
    } else {
        let choice = JSON.parse(saved);
        filterBlog(choice.topic, choice.button);
    }
}
