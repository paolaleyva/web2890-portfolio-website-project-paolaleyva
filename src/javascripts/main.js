// Only the Bootstrap JavaScript this site uses: the collapsing mobile menu
import "bootstrap/js/dist/collapse"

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

// ===================== Contact form =====================
// Invalid forms show inline errors and move focus to the first problem.
// Valid forms are sent to Netlify Forms in the background, then show a success message.
// Without JavaScript, the form still posts normally and lands on thanks.html.
document.querySelectorAll(".needs-validation").forEach((form) => {
  const status = form.querySelector(".form-status")
  const fields = form.querySelectorAll(".form-control")

  const showStatus = (message, type) => {
    status.textContent = message
    status.classList.toggle("is-success", type === "success")
    status.classList.toggle("is-error", type === "error")
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault()
    fields.forEach((field) => field.setAttribute("aria-invalid", String(!field.checkValidity())))

    if (!form.checkValidity()) {
      form.classList.add("was-validated")
      form.querySelector(":invalid").focus()
      showStatus("Please fix the highlighted fields.", "error")
      return
    }

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString(),
      })
      if (!response.ok) throw new Error(response.statusText)

      form.reset()
      form.classList.remove("was-validated")
      fields.forEach((field) => field.removeAttribute("aria-invalid"))
      showStatus("✓ Thanks for reaching out! I’ll get back to you soon.", "success")
    } catch {
      showStatus(`Sorry, your message didn’t send. Please try again or email me at paolaleyva.slc@gmail.com.`, "error")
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
