# CareWell Hospital

A responsive website for a fictional hospital, built for **COM109 Client-Side Development (CW2 group project)**.

Patients can find information about the hospital, create an account, book appointments and manage their bookings. The site has 9 linked pages built with HTML5, CSS3, Bootstrap 5.3.3 and plain JavaScript.

Everything runs in the browser with no server or internet connection. The browser's `localStorage` and `sessionStorage` act as the database.

## Running the site

1. Download or clone the repository.
2. Open `index.html` in any modern browser (Chrome, Edge, Firefox or Safari).

No installation or build step is needed. To book an appointment, create an account on the Log in page first.

## Pages

| Page | File | What's on it |
| --- | --- | --- |
| Home | `index.html` | Full-screen hospital photo, key facts, hospital in numbers, featured services, doctors and blog posts |
| About | `about.html` | The hospital's story, mission and values, history table and facilities |
| Services | `services.html` | All 9 departments, with jump links to each one |
| Doctors | `doctors.html` | 8 doctor profiles with a department filter and a clinic-days table each |
| Blog | `blog.html` | 6 health articles with a topic filter |
| Book Appointment | `book.html` | The booking form, for logged-in patients |
| My Appointments | `appointments.html` | The logged-in patient's own bookings and sent messages |
| Contact | `contact.html` | Contact details, a message form, opening hours and a FAQ |
| Log in | `login.html` | Log in, create an account and log out |

## Features

- **Accounts.** Patients create an account and log in. Each patient only sees their own bookings and messages.
- **Booking.** The form fills in the patient's details and offers only the doctors in the chosen department. It checks every field, blocks a doctor being booked twice for the same date and time, and gives each booking a reference such as `CW-1001`.
- **Managing bookings.** My Appointments lets patients filter, cancel or delete their bookings, and the menu shows how many they have.
- **Quick booking.** A Book button on any doctor or service opens the booking form with that department and doctor already chosen.
- **Filters.** The Doctors and Blog pages filter by department or topic and remember the choice after a reload.
- **Responsive design.** A mobile-first layout that rearranges for phone, tablet and desktop, with a menu that stays at the top while scrolling.

### Data storage

| Storage | Used for | Lasts |
| --- | --- | --- |
| `localStorage` | Patient accounts, bookings, messages, saved filters | Until cleared, even after the browser is closed |
| `sessionStorage` | The logged-in patient | Until the browser is closed |

## Accessibility

- Skip link to the main content
- Labelled form fields
- Alt text on images
- Tables with captions and headers
- Error messages in words, not colour alone

## Techniques used

The site uses the techniques taught in COM109 Notes 1–6: HTML5, CSS3, Bootstrap 5.3.3 and plain JavaScript, including DOM manipulation, events, form validation, `localStorage` and `sessionStorage`.

**Beyond the COM109 notes (written with AI assistance)**

The following go beyond what was covered in the module notes and were written with the help of AI:

1. **Home page background photo** (CSS, section 11 of `css/style.css`)

   ```css
   .hero {
       background-image: url("../images/hero-building.jpg");
       background-size: cover;
       background-position: center;
   }
   ```

   - `background-image` puts the hospital photo behind the first screen. Notes 2 only teach `background-color`.
   - `background-size: cover` makes the photo fill the section without being squashed.
   - `background-position: center` keeps the middle of the photo in view on every screen size.

2. **The menu that stays at the top while you scroll** (Bootstrap)

   ```html
   <header class="sticky-top">
   ```

   `sticky-top` is a Bootstrap class, used on all 9 pages. Notes 3 teach other Bootstrap utility classes, but not this one.

3. **`btn-light`** (Bootstrap)

   ```html
   <a class="btn btn-light">Book an appointment</a>
   ```

   The white "Book an appointment" button on the green bars, used on 7 pages. Notes 3 teach the same `btn` + colour pattern (`btn-primary`, `btn-danger`, `btn-outline`), but do not name `btn-light` itself.

Everything else is inside the notes. Some Bootstrap classes use numbers the notes don't show, such as `col-md-5` or `py-5`, but they follow the patterns taught in Notes 3 (`col-md-`, `m-3`, `my-5`).

## Project structure

```
Carewell-Hospital-CW2-COM109/
├── index.html
├── about.html
├── services.html
├── doctors.html
├── blog.html
├── book.html
├── appointments.html
├── contact.html
├── login.html
├── css/
│   └── style.css         styles for all 9 pages
├── js/                   five JavaScript files: accounts, booking, filters, validation and storage
└── images/
```

## Team

The work was split by file, so each file has one owner who built it. The group agreed an equal share of the marks.

| Member | Share | Pages and files |
| --- | --- | --- |
| Purnika | 33.3% | `login.html`, `book.html`, `appointments.html`, all five JavaScript files |
| Kanchan Magar | 33.3% | `index.html`, `services.html`, `blog.html` |
| Rejina | 33.3% | `about.html`, `doctors.html`, `contact.html`, `css/style.css` |

## Limitations

This is coursework, so accounts and bookings are stored in the browser. A real hospital site would need a server and a secure database, so that passwords are protected and patients can see their bookings on any device.
