// Only the Bootstrap JavaScript this site uses: the collapsing mobile menu
import "bootstrap/js/dist/collapse"

// ===================== Light / dark theme toggle =====================
// The saved theme is applied by a small inline script in each page's <head>,
// so the page never flashes the wrong theme. This wires up the button.
const root = document.documentElement
const themeToggle = document.querySelector(".theme-toggle")

function showTheme(theme) {
  const isDark = theme === "dark"
  themeToggle.setAttribute("aria-pressed", String(isDark))
  themeToggle.querySelector(".bi").className = isDark ? "bi bi-sun" : "bi bi-moon-stars"
}

if (themeToggle) {
  showTheme(root.getAttribute("data-bs-theme"))
  themeToggle.addEventListener("click", () => {
    const theme = root.getAttribute("data-bs-theme") === "dark" ? "light" : "dark"
    root.setAttribute("data-bs-theme", theme)
    localStorage.setItem("theme", theme)
    showTheme(theme)
  })
}

// ===================== Portfolio filter =====================
const filterButtons = document.querySelectorAll("[data-filter]")
const projectCols = document.querySelectorAll(".project-col")
const filterStatus = document.querySelector(".filter-status")

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter
    let shown = 0

    filterButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)))
    projectCols.forEach((col) => {
      const match = filter === "all" || col.dataset.category.split(" ").includes(filter)
      col.hidden = !match
      if (match) shown++
    })

    if (filterStatus) {
      filterStatus.textContent = `Showing ${shown} ${shown === 1 ? "project" : "projects"}`
    }
  })
})

// ===================== Accessible form validation =====================
// Invalid forms show inline errors and move focus to the first problem.
// Valid forms submit normally so Netlify Forms can receive them.
document.querySelectorAll(".needs-validation").forEach((form) => {
  const status = form.querySelector(".form-status")
  const fields = form.querySelectorAll(".form-control, .form-select")

  form.addEventListener("submit", (event) => {
    fields.forEach((field) => field.setAttribute("aria-invalid", String(!field.checkValidity())))

    if (!form.checkValidity()) {
      event.preventDefault()
      form.classList.add("was-validated")
      form.querySelector(":invalid").focus()
      if (status) status.textContent = "Please fix the highlighted fields."
    }
  })

  // Clear a field's error as soon as it becomes valid
  fields.forEach((field) => {
    field.addEventListener("input", () => {
      if (form.classList.contains("was-validated")) {
        field.setAttribute("aria-invalid", String(!field.checkValidity()))
      }
    })
  })
})
