if (document.getElementById("quiz-game")) {
  const quizDiv = document.getElementById("quiz-game")
  quizDiv.innerHTML = `
    <p>When was Canberra founded? 🤔</p>
    <button data-answer="wrong">1901</button>
    <button data-answer="correct">1913</button>
    <button data-answer="wrong">1950</button>
  `
  quizDiv.addEventListener("click", e => {
    if (e.target.tagName === "BUTTON") {
      if (e.target.dataset.answer === "correct") {
        e.target.innerText = "✅ Correct!"
      } else {
        e.target.innerText = "❌ Try again!"
      }
    }
  })
}

if (document.getElementById("timeline-game")) {
  const events = [
    {id: "e1", text: "1908: Capital chosen"},
    {id: "e2", text: "1913: City founded"},
    {id: "e3", text: "1927: Parliament opened"}
  ]
  const container = document.getElementById("timeline-game")
  container.innerHTML = '<div class="timeline-pool"></div><div class="timeline-slots"></div><div class="timeline-controls"><button id="check-timeline">Check Order</button><button id="reset-timeline">Reset</button><p id="timeline-result"></p></div>'
  const pool = container.querySelector(".timeline-pool")
  const slotsContainer = container.querySelector(".timeline-slots")
  const shuffled = events.slice().sort(() => Math.random() - 0.5)
  shuffled.forEach(ev => {
    const card = document.createElement("div")
    card.className = "timeline-card"
    card.draggable = true
    card.dataset.id = ev.id
    card.textContent = ev.text
    pool.appendChild(card)
  })
  for (let i = 0; i < events.length; i++) {
    const slot = document.createElement("div")
    slot.className = "timeline-slot"
    slot.dataset.index = i
    slot.innerHTML = '<div class="placeholder">Drop here</div>'
    slotsContainer.appendChild(slot)
  }
  let dragged = null
  container.addEventListener("dragstart", e => {
    const c = e.target.closest(".timeline-card")
    if (!c) return
    dragged = c
    setTimeout(() => c.classList.add("dragging"), 0)
  })
  container.addEventListener("dragend", e => {
    const c = e.target.closest(".timeline-card")
    if (!c) return
    c.classList.remove("dragging")
    dragged = null
  })
  container.addEventListener("dragover", e => {
    e.preventDefault()
    const slot = e.target.closest(".timeline-slot")
    if (slot) slot.classList.add("slot-hover")
  })
  container.addEventListener("dragleave", e => {
    const slot = e.target.closest(".timeline-slot")
    if (slot) slot.classList.remove("slot-hover")
  })
  container.addEventListener("drop", e => {
    e.preventDefault()
    const slot = e.target.closest(".timeline-slot")
    if (!slot || !dragged) return
    slot.classList.remove("slot-hover")
    const existing = slot.querySelector(".timeline-card")
    if (existing && existing !== dragged) {
      pool.appendChild(existing)
    }
    slot.appendChild(dragged)
  })
  pool.addEventListener("dragover", e => {
    e.preventDefault()
  })
  pool.addEventListener("drop", e => {
    e.preventDefault()
    if (dragged) pool.appendChild(dragged)
  })
  container.querySelector("#check-timeline").addEventListener("click", () => {
    const slotEls = Array.from(slotsContainer.querySelectorAll(".timeline-slot"))
    const placed = slotEls.map(s => {
      const c = s.querySelector(".timeline-card")
      return c ? c.dataset.id : null
    })
    const result = container.querySelector("#timeline-result")
    if (placed.includes(null)) {
      result.textContent = "Place all events to check"
      return
    }
    const correctOrder = events.map(ev => ev.id)
    let correct = true
    for (let i = 0; i < correctOrder.length; i++) {
      if (placed[i] !== correctOrder[i]) {
        correct = false
        break
      }
    }
    if (correct) result.innerHTML = "🎉 Correct order! Great job!"
    else result.innerHTML = "❌ Not correct yet — try swapping a card."
  })
  container.querySelector("#reset-timeline").addEventListener("click", () => {
    pool.innerHTML = ""
    slotsContainer.querySelectorAll(".timeline-slot").forEach(s => s.innerHTML = '<div class="placeholder">Drop here</div>')
    const shuffled2 = events.slice().sort(() => Math.random() - 0.5)
    shuffled2.forEach(ev => {
      const card = document.createElement("div")
      card.className = "timeline-card"
      card.draggable = true
      card.dataset.id = ev.id
      card.textContent = ev.text
      pool.appendChild(card)
    })
    container.querySelector("#timeline-result").textContent = ""
  })
}

if (document.getElementById("memory-game")) {
  const cards = ["🏛️","🏛️","🎨","🎨","🌊","🌊"]
  const shuffled = cards.sort(() => Math.random() - 0.5)
  const game = document.getElementById("memory-game")
  let firstCard = null
  let lockBoard = false
  shuffled.forEach(c => {
    const btn = document.createElement("button")
    btn.className = "mem-card"
    btn.textContent = "❓"
    btn.dataset.value = c
    btn.addEventListener("click", () => {
      if (lockBoard || btn.classList.contains("matched") || btn === firstCard) return
      btn.textContent = c
      if (!firstCard) {
        firstCard = btn
      } else {
        if (firstCard.dataset.value === btn.dataset.value) {
          firstCard.classList.add("matched")
          btn.classList.add("matched")
          firstCard = null
          if (document.querySelectorAll("#memory-game .mem-card:not(.matched)").length === 0) {
            game.insertAdjacentHTML("beforeend", "<p>🎉 You Win! 🎉</p>")
          }
        } else {
          lockBoard = true
          setTimeout(() => {
            firstCard.textContent = "❓"
            btn.textContent = "❓"
            firstCard = null
            lockBoard = false
          }, 800)
        }
      }
    })
    game.appendChild(btn)
  })
}

if (document.getElementById("kangaroo-btn")) {
  let score = 0
  const btn = document.getElementById("kangaroo-btn")
  const scoreDisplay = document.getElementById("score")
  btn.addEventListener("click", () => {
    score++
    scoreDisplay.textContent = "Score: " + score + " 🦘"
    btn.animate([{ transform: "translateY(0) scale(1)" }, { transform: "translateY(-18px) scale(1.25)" }, { transform: "translateY(0) scale(1)" }], {
      duration: 400
    })
  })
}
