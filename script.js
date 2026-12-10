/* ===============================
   1. Hamburger menu
   =============================== */
const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");

function setMenu(isOpen) {
    navLinks.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    menuToggle.innerHTML = isOpen ? "&#10005;" : "&#9776;"; // X or hamburger icon
}

menuToggle.addEventListener("click", function () {
    setMenu(!navLinks.classList.contains("open"));
});

// Close the menu after a link is clicked (stretch goal)
navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        setMenu(false);
    });
});

// If the screen grows to desktop size, reset the menu
window.addEventListener("resize", function () {
    if (window.innerWidth > 768) {
        setMenu(false);
    }
});

/* ===============================
   2. Project data
   To add a new project, add a new object to this array.
   Use "#" as the link if the project has no link yet.
   =============================== */
const projects = [
    {
        title: "Personal Portfolio",
        description: "A personal website created using HTML, CSS and JavaScript to showcase my skills and profile.",
        tags: ["HTML/CSS", "JavaScript"],
        link: "https://github.com/Subhash2828/my-first-portfolio"
    },
    {
        title: "Disaster Preparedness System",
        description: "An educational project concept to help students learn disaster preparedness and emergency response.",
        tags: ["Concept"],
        link: "#"
    },
    {
        title: "Python Learning Projects",
        description: "Small programming exercises created while learning Python fundamentals.",
        tags: ["Python"],
        link: "#"
    }
];

/* ===============================
   3. Render project cards
   =============================== */
const projectContainer = document.querySelector("#project-container");

function renderProjects(category = "All") {
    // Pick only the projects that match the selected category
    const filtered = projects.filter(function (project) {
        return category === "All" || project.tags.includes(category);
    });

    // Clear old cards before drawing new ones
    projectContainer.innerHTML = "";

    if (filtered.length === 0) {
        projectContainer.innerHTML = '<p class="no-projects">No projects in this category yet.</p>';
        return;
    }

    filtered.forEach(function (project) {
        const tagsHtml = project.tags
            .map(function (tag) { return "<li>" + tag + "</li>"; })
            .join("");

        const linkHtml = project.link === "#"
            ? '<p class="project-note">Link coming soon</p>'
            : '<a class="project-link" href="' + project.link + '" target="_blank" rel="noopener">View project</a>';

        projectContainer.innerHTML += `
            <article class="project-card">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <ul class="project-tags">${tagsHtml}</ul>
                ${linkHtml}
            </article>
        `;
    });
}

/* ===============================
   4. Filter buttons
   =============================== */
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        // Highlight only the clicked button
        filterButtons.forEach(function (btn) { btn.classList.remove("active"); });
        button.classList.add("active");

        renderProjects(button.dataset.filter);
    });
});

// Show all projects when the page first loads
renderProjects();
