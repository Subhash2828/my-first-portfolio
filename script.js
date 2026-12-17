
/* =====================================
   1. HAMBURGER MENU
===================================== */

const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");

function setMenu(isOpen) {
    navLinks.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu"
    );
    menuToggle.innerHTML = isOpen ? "&#10005;" : "&#9776;";
}

menuToggle.addEventListener("click", function () {
    setMenu(!navLinks.classList.contains("open"));
});

navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        setMenu(false);
    });
});

window.addEventListener("resize", function () {
    if (window.innerWidth > 768) {
        setMenu(false);
    }
});


/* =====================================
   2. PROJECT DATA
===================================== */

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


/* =====================================
   3. RENDER PROJECT CARDS
===================================== */

const projectContainer = document.querySelector("#project-container");

function renderProjects(category = "All") {

    const filtered = projects.filter(function (project) {
        return category === "All" || project.tags.includes(category);
    });

    projectContainer.innerHTML = "";

    if (filtered.length === 0) {
        projectContainer.innerHTML =
            '<p class="no-projects">No projects in this category yet.</p>';
        return;
    }

    filtered.forEach(function (project) {

        const tagsHtml = project.tags
            .map(function (tag) {
                return "<li>" + tag + "</li>";
            })
            .join("");

        const linkHtml = project.link === "#"
            ? '<p class="project-note">Link coming soon</p>'
            : '<a class="project-link" href="' + project.link +
              '" target="_blank" rel="noopener noreferrer">View project</a>';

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


/* =====================================
   4. PROJECT FILTER BUTTONS
===================================== */

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        renderProjects(button.dataset.filter);
    });
});

renderProjects();


/* =====================================
   5. DARK / LIGHT MODE
===================================== */

const themeToggle = document.querySelector("#theme-toggle");

// Apply the saved theme when the page opens
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

function updateThemeButton() {

    const isDark = document.body.classList.contains("dark-mode");

    if (isDark) {
        themeToggle.textContent = "☀️ Light Mode";
        themeToggle.setAttribute("aria-label", "Switch to light mode");
    } else {
        themeToggle.textContent = "🌙 Dark Mode";
        themeToggle.setAttribute("aria-label", "Switch to dark mode");
    }
}

updateThemeButton();

// Switch theme when the button is clicked
themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    const currentTheme = document.body.classList.contains("dark-mode")
        ? "dark"
        : "light";

    localStorage.setItem("portfolio-theme", currentTheme);

    updateThemeButton();
});


/* =====================================
   6. GITHUB REPOSITORY API
===================================== */

const GITHUB_API_URL =
    "https://api.github.com/users/Subhash2828/repos?sort=updated&per_page=100";

const repoContainer = document.querySelector("#repo-container");


async function loadRepositories() {

    // Show loading message
    repoContainer.innerHTML =
        '<p class="repo-loading">Loading GitHub repositories...</p>';

    try {

        // Request repository data from GitHub
        const response = await fetch(GITHUB_API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch GitHub repositories.");
        }

        const repositories = await response.json();

        if (!Array.isArray(repositories) || repositories.length === 0) {
            throw new Error("No public repositories were found.");
        }

        // Display up to five recently updated repositories
        const selectedRepos = repositories.slice(0, 5);

        repoContainer.innerHTML = "";

        selectedRepos.forEach(function (repo) {

            const card = document.createElement("article");
            card.className = "repo-card";

            const title = document.createElement("h3");
            title.textContent = "📁 " + repo.name;

            const description = document.createElement("p");
            description.textContent =
                repo.description || "No description provided.";

            const meta = document.createElement("div");
            meta.className = "repo-meta";

            const language = document.createElement("span");
            language.textContent =
                "💻 " + (repo.language || "Not specified");

            const stars = document.createElement("span");
            stars.textContent = "⭐ " + repo.stargazers_count;

            const link = document.createElement("a");
            link.href = repo.html_url;
            link.textContent = "View Repository →";
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            meta.appendChild(language);
            meta.appendChild(stars);

            card.appendChild(title);
            card.appendChild(description);
            card.appendChild(meta);
            card.appendChild(link);

            repoContainer.appendChild(card);
        });

        // Explain if fewer than five public repositories exist
        if (repositories.length < 5) {
            const note = document.createElement("p");
            note.className = "repo-loading";
            note.textContent =
                "Showing all " + repositories.length +
                " available public repositories.";
            repoContainer.appendChild(note);
        }

    } catch (error) {

        // Display error message
        repoContainer.innerHTML = `
            <p class="repo-error">
                ⚠️ ${error.message}
                Please check your internet connection and try again.
            </p>
            <button class="filter-btn" id="retry-repos" type="button">
                Try Again
            </button>
        `;

        document.querySelector("#retry-repos").addEventListener(
            "click",
            loadRepositories
        );
    }
}

// Load repositories when the page opens
loadRepositories();
