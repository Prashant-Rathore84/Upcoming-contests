async function loadContests() {
  // 1️⃣ Fetch contests
  const res = await fetch("https://competeapi.vercel.app/contests/upcoming")
  const contests = await res.json()
  console.log("Contests API:", contests)

  // 2️⃣ Template + container
  const template = document.getElementById("contest-card-template")
  const container = document.getElementById("cards-container")

  // 3️⃣ Loop
  contests.forEach((contest, index) => {
    const clone = template.content.cloneNode(true)

    // 🔥🔥🔥 FIX #1: CARD CREATE HOTE HI PLATFORM SET 🔥🔥🔥
    const cardWrapper = clone.querySelector(".col-lg-4")
    cardWrapper.dataset.platform = contest.site.trim().toLowerCase()
    // 👆👆👆 YAHI MAIN MISSING THA

    // Title
    const titleEl = clone.querySelector(".contest-name")
    titleEl.textContent = contest.title

    // Badge (site name)
    const badgeEl = clone.querySelector(".contest-platform")
    badgeEl.textContent = contest.site

    // Colors
    const colors = {
      codeforces: "bg-danger text-white",
      codechef: "bg-warning text-dark",
      leetcode: "bg-orange text-white",
      atcoder: "bg-info text-dark"
    }

    const siteKey = contest.site.trim().toLowerCase()
    badgeEl.className = `badge border ${colors[siteKey] || "bg-secondary text-dark"}`

    // Date & Time
    const dateEl = clone.querySelector(".contest-date")
    const timeEl = clone.querySelector(".contest-time")

    const start = new Date(contest.startTime)
    dateEl.textContent = start.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric"
    })

    timeEl.textContent =
      start.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      }) + " • " + contest.duration

    // Link
    const linkEl = clone.querySelector(".contest-link")
    linkEl.href = contest.url

    // Append
    container.appendChild(clone)
  })
}


// 🔽 FILTER LOGIC (YE PEHLE SE SAHI THA)
const filterButtons = document.querySelectorAll(".platform-filters button")

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const selectedPlatform = button.dataset.platform
    const cards = document.querySelectorAll("#cards-container .col-lg-4")

    cards.forEach(card => {
      const cardPlatform = card.dataset.platform

      if (selectedPlatform === "all" || cardPlatform === selectedPlatform) {
        card.style.display = "block"
      } else {
        card.style.display = "none"
      }
    })
  })
})

// Load contests
document.addEventListener("DOMContentLoaded", loadContests)
