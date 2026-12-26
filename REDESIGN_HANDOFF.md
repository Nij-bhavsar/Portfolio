# Portfolio redesign handoff

This document records the current portfolio's content, page structure, file relationships, interactions, and assets so a redesign can preserve or deliberately update everything that is already here.

## 1. Project snapshot

- **Owner/name shown:** Nij D. Bhavsar (also shown as Nij Bhavsar / NB).
- **Current format:** Static multi-page HTML, CSS, and vanilla JavaScript.
- **Published URL in README:** `https://nij-bhavsar.github.io/Portfolio/` (GitHub Pages).
- **Main entry point:** `index.html`.
- **Other pages:** `projects.html` and four project detail pages under `project-category/`.
- **Build tooling:** The repository has a Vite starter `package-lock.json`, `main.js`, `counter.js`, and `style.css`, but the live HTML pages do not use that starter entry point. There is no `package.json` in this project folder. The HTML pages link directly to `css/` and `js/`.

## 2. Current visitor flow

```text
index.html
  ├─ Home hero → projects.html
  ├─ Home hero → #contact
  ├─ Header links → About / Experience / Skills / Contact sections
  ├─ Header Projects → projects.html
  ├─ Resume button → assets/Nij_Bhavsar_resume.pdf (home/projects spelling)
  └─ Contact form → opens a prefilled mailto to nijbhavsar4433@gmail.com

projects.html
  ├─ All / Web / Mobile / ML-AI filters (only Web currently has cards)
  ├─ MessHub card → project-category/project-messhub.html
  ├─ Contract Management System card → project-category/project-contract-management-system.html
  └─ Tracelly card → project-category/project-tracelly.html

Each detail page → shared header/navigation → project content/gallery → Back to Projects
```

Project cards are clickable; the destination is built from each card's `data-slug` as `project-category/project-${slug}.html`. The current three card slugs match three detail pages. `project-portfolio-project.html` exists as a fourth detail page but has no card in `projects.html`.

## 3. Page content inventory

### Home — `index.html`

1. **Header:** NB logo, hamburger menu, Home/About/Experience/Skills/Projects/Contact links, and Download Resume.
2. **Hero:** “Hello, my name is”, “Nij D. Bhavsar”, “I build things for the web.” Intro says he is a Computer Science Engineer focused on full-stack and frontend development and intuitive, efficient digital experiences. CTAs: View Projects and Contact Me. Portrait uses `assets/Nij.jpeg`.
3. **About:** Computer Engineer/builder positioning. Copy says recently graduated with a Bachelor's in Computer Science Engineering at Sitarambhai Naranji Patel Institute of Technology, GTU; mentions curiosity, team projects, hackathons, and open-source initiatives.
   - Bachelor of Engineering in Computer Science — SNPIT, Bardoli | GTU | 2022–2026 | CGPA 8.72/10.
   - Secondary and Higher Secondary — MG School, Pratapnagar | 2018–2022 | average 84%.
   - Primary — Global International School, Rankuva | 2009–2018 | average 94%.
   - About image is an external Pexels URL, not a local asset.
4. **Professional Experience:**
   - Skyttus Pvt. Ltd., Valsad internship; stated 4 months, 1 Jan–1 May 2026. Built MessHub. Stack listed as React JS, ASP.NET Web API, SQL Server; copy describes admin, staff, and student dashboards and Razorpay fees payment.
   - Yanolja Cloud Solutions, Surat internship; stated 2 weeks, 1–15 July 2025. Group project Tracelly lost and found for travel/hotel items. Stack listed as React JS, Express JS, MongoDB.
5. **Areas of Interest / job focus:** actively seeking user interface, full-stack, Python/web roles. Cards for Frontend Developer, Full Stack Developer, Python Developer. Closing copy seeks real project contributions, technical growth, and teams valuing design, clean code, and learning.
6. **Skills:** Frontend — React JS, HTML, CSS, JavaScript. Backend — Node.js, Python, Java, .NET. Database — SQL, SQL Server. (Some scroll animation code looks for progress bars, but this markup has skill tiles rather than progress bars.)
7. **Contact:** Email `nijbhavsar4433@gmail.com`; phone `+91 9313234412`; location Navsari, Gujarat, India. Social links: GitHub dashboard, LinkedIn `nij-bhavsar-cse`, Instagram `the_nb.23`, Facebook share link. Form fields: name, email, subject, message; submit opens the user's email client with a mailto draft. No server-side submission.
8. **Footer:** Nij D. Bhavsar and 2026 copyright. Back-to-top control.

### Projects — `projects.html`

- Shared site navigation and resume button.
- Filter buttons: All, Web, Mobile, ML/AI. Three cards are all categorized `web`.
- **MessHub:** mess management; React JS, ASPDOTNET WEB API, SQL SERVER; thumbnail `Homepage_MH.png`.
- **Contract Management System:** contractor/worker coordination and task tracking; React JS, ASPDOTNET WEB API, SQL SERVER; thumbnail `CMS_loginpage.png`.
- **Tracelly — Lost & Found:** report lost items; React JS, EXPRESS JS, MONGODB; thumbnail `TR_loginpage.png`.
- Footer and back-to-top control.

### Project detail pages — `project-category/`

All detail pages use shared site CSS and header/footer patterns, show a Back to Projects link, and use local screenshots from `../assets/`.

| File / project | Existing content and stated stack | Screenshot assets |
| --- | --- | --- |
| `project-messhub.html` — MessHub | Internship full-stack app for mess operations. Role-based admin/staff/student access; attendance, payments, menu, leave and item requests; admin manages student/menu/payment/leave records, staff handles requests and coordination, student portal supports attendance, payment, feedback, leave, and menus. Stack: React.js, ASP.NET Web API, SQL Server, Razorpay, responsive UI. | `Homepage_MH.png`, `Registerpage_MH.png`, `loginpage_MH.png`, `Resetpassword_MH.png`, `Admin page_MH.png`, `Staff_MH.png`, `student_MH.png`, `Attendance page_MH.png`, `attendance_student_MH.png`, `menu page_MH.png`, `todays_menu_MH.png`, `Payment_MH.png`, `Payment_student_MH.png`, `razorpay_MH.png`, `feedback_MH.png`, `leave_MH.png`, `leave_admin_MH.png`, `request_items_staff_MH.png`, `request_items_admin_MH.png`, `Student_manage_MH.png`, `User_MH.png`. |
| `project-contract-management-system.html` — Contract Management System | Contract, project coordination, and contractor/worker workflow tool. Describes organized document/task management, visibility, collaboration, dashboards, roles, organization/employee/project/training settings. Stack: React.js, ASP.NET Web API, SQL Server, responsive UI. | `CMS_admin.png`, `CMS_loginpage.png`, `CMS_user.png`, `CMS_userdashboard.png`, `CMS_usersettings.png`, `CMS_rolepermission.png`, `CMS_organizations.png`, `CMS_organizationsetup.png`, `CMS_departments.png`, `CMS_designations.png`, `CMS_employees.png`, `CMS_projectcreation.png`, `CMS_projectassign.png`, `CMS_subcontractoronboarding.png`, `CMS_trainingmaster.png`, `CMS_scheduletrainingmaster.png`, `CMS_employeetrainingattendance.png`, `CMS_settings.png`. |
| `project-tracelly.html` — Tracelly — Lost & Found | Lost/found reporting platform for missing items, tracking, finder/owner connections. Highlights item tracking, staff/manager dashboards, requests, approvals, and support. Stack: React.js, Express.js, MongoDB, responsive web interface. | `TR_loginpage.png`, `TR_reportitem.png`, `TR_founditemform.png`, `TR_contactsupportform.png`, `TR_staffdashboard.png`, `TR_managerdashboard.png`, `TR_founditemsstaff.png`, `TR_guestitemrequest.png`, `TR_approveitems.png`, `TR_trackroomitemrequests.png`. |
| `project-portfolio-project.html` — My Portfolio | Describes this site as HTML/CSS/JavaScript, with responsive layout, project filters/detail pages, skills, contact links, and downloadable resume. Has profile image and a Back to Projects link. | `Nij.jpeg`. |

## 4. File map and dependencies

```text
Portfolio/
├─ index.html                         Home page; loads css/* and js/*
├─ projects.html                      Projects list; loads css/* and js/*
├─ project-category/
│  ├─ project-messhub.html            MessHub detail; uses ../css, ../js, ../assets
│  ├─ project-contract-management-system.html
│  ├─ project-tracelly.html
│  └─ project-portfolio-project.html  Existing but not linked from project cards
├─ css/
│  ├─ style.css                       Main site design system/components/layout
│  └─ responsive.css                  Responsive rules at 1500, 768, and 480 px
├─ js/
│  ├─ main.js                         Preloader, scroll/header behavior, smooth anchors,
│  │                                  mailto contact form, reveal/active section behavior
│  ├─ navbar.js                       Mobile menu, resize/outside close, resume download,
│  │                                  also header and active-nav scroll listeners
│  └─ projects.js                     Project filters, reveal animation, card navigation
├─ assets/                            Profile photo, resume PDF, project screenshots
├─ README.md                          Published site URL only
├─ main.js, counter.js, style.css     Unused Vite starter leftovers (not imported by HTML)
└─ package-lock.json                  Vite starter lockfile; no package.json is present
```

Every public page loads Font Awesome 6.4.0 CSS from cdnjs. `index.html` and `projects.html` reference `/favicon.svg`, but there is no favicon file in the project assets/tree. Detail pages do not declare that favicon. External Pexels image and Font Awesome CDN mean those resources need network access.

### Script behavior

- `js/main.js`: hides `.preloader` after window load; adds `.scrolled` to header after 50px; shows `.back-to-top` after 300px; smooth-scrolls same-page hash links; contains an observer for `.progress` elements and `.animate` elements; validates contact fields/email then creates a mailto draft addressed to the portfolio email; updates active hash links while scrolling. The typing animation function is defined but is not called.
- `js/navbar.js`: toggles mobile nav and body scroll lock; closes on outside click and resize above 768px; intercepts `.resume-btn` and downloads `assets/Nij_Bhavsar_Resume.pdf`; adds another header scroll listener and another active-nav listener.
- `js/projects.js`: filters cards by `data-category`, animates project cards on entering the project section, navigates on card or image click using `data-slug`.
- Home and project index load all three scripts. Detail pages load `main.js` and `navbar.js` only.

## 5. Asset inventory

All listed image/PDF files are in `assets/`.

- **Identity and resume:** `Nij.jpeg` (portrait), `Nij_Bhavsar_resume.pdf` (downloadable resume; lowercase `resume` in this filename).
- **MessHub (21 screenshots):** `Admin page_MH.png`, `Attendance page_MH.png`, `attendance_student_MH.png`, `feedback_MH.png`, `Homepage_MH.png`, `leave_admin_MH.png`, `leave_MH.png`, `loginpage_MH.png`, `menu page_MH.png`, `Notification_admin_MH.png`, `Payment_MH.png`, `Payment_student_MH.png`, `razorpay_MH.png`, `Registerpage_MH.png`, `request_items_admin_MH.png`, `request_items_staff_MH.png`, `Resetpassword_MH.png`, `Staff_MH.png`, `Student_manage_MH.png`, `student_MH.png`, `todays_menu_MH.png`, `User_MH.png`. (22 files are present; detail page displays 21 and does not currently display `Notification_admin_MH.png`.)
- **Contract Management System (18 screenshots):** `CMS_admin.png`, `CMS_departments.png`, `CMS_designations.png`, `CMS_employees.png`, `CMS_employeetrainingattendance.png`, `CMS_loginpage.png`, `CMS_organizations.png`, `CMS_organizationsetup.png`, `CMS_projectassign.png`, `CMS_projectcreation.png`, `CMS_rolepermission.png`, `CMS_scheduletrainingmaster.png`, `CMS_settings.png`, `CMS_subcontractoronboarding.png`, `CMS_trainingmaster.png`, `CMS_user.png`, `CMS_userdashboard.png`, `CMS_usersettings.png`.
- **Tracelly (10 screenshots):** `TR_approveitems.png`, `TR_contactsupportform.png`, `TR_founditemform.png`, `TR_founditemsstaff.png`, `TR_guestitemrequest.png`, `TR_loginpage.png`, `TR_managerdashboard.png`, `TR_reportitem.png`, `TR_staffdashboard.png`, `TR_trackroomitemrequests.png`.

The About section's Pexels image is remote, so it is not included above. Some existing screenshot alt text/captions are generic or do not match the screenshot, especially MessHub gallery entries; review and rewrite these during redesign.

## 6. Existing design and responsive behavior

- Main stylesheet defines CSS variables for dark navy, blue accent, light gray/white surfaces, typography, spacing, small radius, and transitions.
- Site uses a centered `.container`, fixed/sticky style header with a scroll state, hero/profile treatment, section title rules, cards/grids for experience, interests, skills, projects, contact, and screenshot galleries.
- `responsive.css` changes layout and navigation at 1500px, 768px, and 480px. At mobile widths it presents a hamburger and off-canvas navigation, stacks hero/content/cards, and adjusts text/image sizing.
- `style.css` also contains responsive blocks at 980px, so responsive behavior is split between two files.
- Reusable CSS class families include `.header`, `.navbar`, `.hamburger`, `.container`, `.section-title`, `.hero-*`, `.about-*`, `.experience-*`, `.interest-*`, `.skills-*`, `.project-*`, `.contact-*`, `.footer`, `.back-to-top`, and `.animate`.

## 7. Redesign facts to verify or resolve

These are existing inconsistencies/implementation details to account for before carrying content into a redesign:

1. The resume file is `Nij_Bhavsar_resume.pdf`, but `navbar.js` hardcodes `Nij_Bhavsar_Resume.pdf`. The link in home/projects HTML uses lowercase `resume`; the project details link uses uppercase `Resume`. This can break on case-sensitive hosting, and the script's relative path can also be wrong from nested detail pages.
2. The Tracelly detail page logo/footer use `href="index.html"` from inside `project-category/`, which points to a nonexistent nested path. Portfolio detail page has the same issue. Use `../index.html`.
3. Several displayed dates and statements are time-sensitive: “recently graduate,” the current education range 2022–2026, Skyttus internship dates in 2026, and the 2026 footer. Confirm those values and status for the redesign.
4. The GitHub link currently goes to `github.com/dashboard`, not a public profile URL.
5. Mobile and ML/AI filters have no matching projects. `project-portfolio-project.html` is not in the visible project grid.
6. Contact submission only launches a local mail client; there is no backend/form service. Ensure this behavior is intentional in the new design.
7. The About section image is a hotlinked Pexels image; the favicon is referenced but absent; Font Awesome depends on a CDN.
8. HTML includes malformed/duplicated closing tags in places, and mojibake is visible in some source text comments/labels (for example em dashes/copyright). Normalize document structure and UTF-8 text as pages are rebuilt.
9. Navigation/header scroll and active-link behavior is implemented in both `main.js` and `navbar.js`. The scripts should be consolidated or their responsibilities clearly separated in a redesign.
10. Some asset names contain spaces and mixed capitalization (`Admin page_MH.png`, `menu page_MH.png`, `Attendance page_MH.png`); preserve exact spelling/case or normalize filenames and references together.

## 8. Suggested redesign content checklist

- [ ] Confirm name/role/tagline and short bio.
- [ ] Confirm education, internship dates/status, accomplishments, and whether contact details should remain public.
- [ ] Confirm public GitHub profile, social links, resume version, and actual email/contact method.
- [ ] Decide which projects are featured, project categories, and whether portfolio itself should be listed as a project.
- [ ] Keep project screenshots mapped to the correct project and replace generic alt text with specific descriptions.
- [ ] Preserve the key journeys: Home → About/Experience/Skills → Projects → Project detail → back; Resume download; Contact.
- [ ] Decide whether redesign remains static HTML or adopts a framework/build pipeline; the current Vite starter files are not wired into the published pages.

