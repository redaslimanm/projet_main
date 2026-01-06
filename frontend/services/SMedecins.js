// ===== GENERATION DOCTORS LIST =====
const doctorsList = document.getElementById("doctorsList");
let doctorsData = [];

// ===== FILTRAGE =====
const specialityFilter = document.getElementById("specialityFilter");
const availabilityFilter = document.getElementById("availabilityFilter");

function applyFilters() {
  const specialityValue = specialityFilter.value;
  const availabilityValue = availabilityFilter.value;

  document.querySelectorAll(".doctor-card").forEach(card => {
    const matchSpeciality = specialityValue === "all" || card.dataset.cat === specialityValue;
    const matchAvailability = availabilityValue === "all" || card.dataset.availability === availabilityValue;
    card.style.display = (matchSpeciality && matchAvailability) ? "block" : "none";
  });
}

if (specialityFilter && availabilityFilter) {
  specialityFilter.addEventListener("change", applyFilters);
  availabilityFilter.addEventListener("change", applyFilters);
}

// FETCH JSON
fetch('../doctors.json')
  .then(res => {
    if (!res.ok) throw new Error('Fichier non trouvé');
    return res.json();
  })
  .then(data => {
    doctorsData = data;
    renderDoctors(doctorsData);
  })
  .catch(err => {
    console.error('Erreur lors du chargement des données:', err);
    // Fallback: essayer avec un chemin différent
    fetch('doctors.json')
      .then(res => {
        if (!res.ok) throw new Error('Fichier non trouvé');
        return res.json();
      })
      .then(data => {
        doctorsData = data;
        renderDoctors(doctorsData);
      })
      .catch(err2 => {
        console.error('Erreur de chargement:', err2);
        // Afficher un message d'erreur à l'utilisateur
        if (doctorsList) {
          doctorsList.innerHTML = '<p style="text-align: center; color: #ff6b6b; padding: 40px;">Erreur lors du chargement des médecins. Veuillez rafraîchir la page.</p>';
        }
      });
  });

// RENDER CARDS
function renderDoctors(data) {
  if (!doctorsList) return;
  
  doctorsList.innerHTML = "";

  data.forEach(doc => {
    const card = document.createElement("article");
    card.classList.add("doctor-card");
    card.dataset.cat = doc.speciality;
    card.dataset.availability = doc.availability;

    // HEADER
    card.innerHTML = `
      <div class="doctor-main">
        <div class="doctor-avatar">${doc.avatar}</div>
        <div class="doctor-info">
          <h3>${doc.name}</h3>
          <p>${capitalizeSpeciality(doc.speciality)} · ${doc.city}</p>
          <div class="doctor-meta">
            <span class="rating">⭐ ${doc.rating}</span>
            <span class="badge verified">✔ Vérifié</span>
            <span class="badge available">Disponible</span>
          </div>
        </div>
        <button class="fav-btn" aria-label="Ajouter aux favoris"><i data-lucide="heart"></i></button>
      </div>
      <div class="doctor-actions">
        <div class="days">
          <button class="day active"><span>Aujourd'hui</span></button>
          <button class="day"><span>Demain</span></button>
          <button class="day"><span>Autre</span></button>
        </div>
        <div class="times-wrapper">
          <button class="nav" onclick="slideTimes(this,-1)" aria-label="Précédent">‹</button>
          <div class="times slider">
            ${renderTimes(doc.times)}
          </div>
          <button class="nav" onclick="slideTimes(this,1)" aria-label="Suivant">›</button>
        </div>
      </div>
      <div class="doctor-footer">
        <span class="price">Consultation : <strong>${doc.price} DH</strong></span>
        <button class="reserve-btn"><span>Prendre rendez-vous</span></button>
      </div>
    `;
    doctorsList.appendChild(card);
  });

  // Initialiser Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.replace();
  }

  // Initialiser les événements
  initFavs();
  initDays();
  initReserveButtons();
}

// Capitaliser la spécialité
function capitalizeSpeciality(speciality) {
  const specialities = {
    'coeur': 'Cardiologue',
    'os': 'Orthopédiste',
    'general': 'Médecin généraliste'
  };
  return specialities[speciality] || speciality.charAt(0).toUpperCase() + speciality.slice(1);
}

// RENDER TIMES 4 par 4
function renderTimes(times) {
  if (!times || times.length === 0) return '<div class="times-page active"><button class="time reserved">Aucun créneau</button></div>';
  
  const pages = [];
  for (let i = 0; i < times.length; i += 4) {
    const chunk = times.slice(i, i + 4);
    const page = `<div class="times-page${i === 0 ? ' active' : ''}">` +
      chunk.map(t => `<button class="time ${t.status}" ${t.status === 'reserved' ? 'disabled' : ''}>${t.hour}</button>`).join("") +
      `</div>`;
    pages.push(page);
  }
  return pages.join("");
}

// ===== SLIDER TIMES =====
function slideTimes(btn, dir) {
  const doctorCard = btn.closest(".doctor-card");
  if (!doctorCard) return;
  
  const wrapper = doctorCard.querySelector(".times.slider");
  if (!wrapper) return;
  
  const pages = wrapper.querySelectorAll(".times-page");
  if (pages.length === 0) return;
  
  let current = Array.from(pages).findIndex(p => p.classList.contains("active"));
  if (current === -1) current = 0;
  
  pages[current].classList.remove("active");
  current += dir;
  
  if (current < 0) current = pages.length - 1;
  if (current >= pages.length) current = 0;
  
  pages[current].classList.add("active");
}

// ===== INITIALISER LES FAVORIS =====
function initFavs() {
  document.querySelectorAll(".fav-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      btn.classList.toggle("fav-active");
      const icon = btn.querySelector("i");
      if (btn.classList.contains("fav-active")) {
        if (icon) icon.setAttribute("data-lucide", "heart");
      } else {
        if (icon) icon.setAttribute("data-lucide", "heart");
      }
      if (typeof lucide !== 'undefined') {
        lucide.replace();
      }
    });
  });
}

// ===== INITIALISER LES BOUTONS JOURS =====
function initDays() {
  document.querySelectorAll(".doctor-card .days .day").forEach(btn => {
    btn.addEventListener("click", function() {
      const card = this.closest(".doctor-card");
      const days = card.querySelectorAll(".days .day");
      
      // Retirer la classe active de tous les boutons
      days.forEach(day => day.classList.remove("active"));
      
      // Ajouter la classe active au bouton cliqué
      this.classList.add("active");
    });
  });
}

// ===== INITIALISER LES BOUTONS DE RÉSERVATION =====
function initReserveButtons() {
  document.querySelectorAll(".reserve-btn").forEach(btn => {
    // Retirer les anciens event listeners si nécessaire
    const newBtn = btn.cloneNode(true);
    btn.parentNode.replaceChild(newBtn, btn);
    
    newBtn.addEventListener("click", function(e) {
      e.preventDefault();
      const card = this.closest(".doctor-card");
      const doctorName = card.querySelector(".doctor-info h3")?.textContent || "Médecin";
      const selectedDay = card.querySelector(".days .day.active")?.textContent || "Aujourd'hui";
      const selectedTime = card.querySelector(".times-page.active .time.available:not([disabled])")?.textContent || "";
      const price = card.querySelector(".price strong")?.textContent || "";
      const speciality = card.querySelector(".doctor-info p")?.textContent.split("·")[0]?.trim() || "";
      const city = card.querySelector(".doctor-info p")?.textContent.split("·")[1]?.trim() || "";
      
      if (!selectedTime) {
        alert("Veuillez sélectionner un créneau disponible");
        return;
      }
      
      // Stocker les informations dans localStorage
      const appointmentData = {
        type: "Médecin",
        name: doctorName,
        speciality: speciality,
        city: city,
        day: selectedDay,
        time: selectedTime,
        price: price,
        date: new Date().toISOString()
      };
      
      localStorage.setItem('appointmentData', JSON.stringify(appointmentData));
      
      // Rediriger vers la page de rendez-vous
      window.location.href = '../Rendez_vs.html';
    });
  });
}





  
