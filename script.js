const hotelsData = [
  {
    id: "grand-nature-resort",
    name: "Grand Nature Resort",
    location: "Bali, Indonesia",
    rating: "4.8",
    reviews: "2.3k reviews",
    pricePerNight: 120,
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "mountain-view-hotel",
    name: "Mountain View Hotel",
    location: "Swiss, Europe",
    rating: "4.7",
    reviews: "1.9k reviews",
    pricePerNight: 150,
    image:
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "beach-paradise-resort",
    name: "Beach Paradise Resort",
    location: "Maldives",
    rating: "4.9",
    reviews: "3.1k reviews",
    pricePerNight: 200,
    image:
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=800&q=80"
  }
];

const hotelListEl = document.getElementById("hotel-list");
const searchFormEl = document.getElementById("hotel-search-form");
const locationInputEl = document.getElementById("location-input");
const checkinInputEl = document.getElementById("checkin-input");
const checkoutInputEl = document.getElementById("checkout-input");
const guestsSelectEl = document.getElementById("hotel-guests");

// Default check-in / check-out date များ သတ်မှတ်ပေးခြင်း
function setDefaultDates() {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  const formatDate = (date) => date.toISOString().split("T")[0];

  if (checkinInputEl && checkoutInputEl) {
    checkinInputEl.value = formatDate(today);
    checkoutInputEl.value = formatDate(tomorrow);
  }
}

// Hotel cards များကို render လုပ်ခြင်း
function renderHotels(list) {
  if (!list.length) {
    hotelListEl.innerHTML = 
      <div class="empty-state">
        <h3>No hotels found</h3>
        <p>Try searching for another destination like Bali, Swiss, or Maldives.</p>
      </div>
    ;
    return;
  }

  const guests = guestsSelectEl ? guestsSelectEl.value : "2";
  const checkin = checkinInputEl ? checkinInputEl.value : "";
  const checkout = checkoutInputEl ? checkoutInputEl.value : "";

  hotelListEl.innerHTML = list
    .map(
      (hotel) => 
      <article class="hotel-card">
        <div class="hotel-card-left">
          <img src="${hotel.image}" alt="${hotel.name}" class="hotel-thumb" />
          <div class="hotel-info">
            <h3>${hotel.name}</h3>
            <p class="hotel-location">📍 ${hotel.location}</p>
            <p class="hotel-rating">
              <span class="star">★</span>
              <strong>${hotel.rating}</strong> (${hotel.reviews})
            </p>
          </div>
        </div>

        <div class="hotel-card-right">
          <div class="hotel-price">$${hotel.pricePerNight}<span>/night</span></div>
          <a
            href="booking.html?type=hotel&id=${hotel.id}&guests=${guests}&checkin=${checkin}&checkout=${checkout}"
            class="btn-book-now"
          >
            Book Now
          </a>
        </div>
      </article>
    
    )
    .join("");
}

// Search form filter လုပ်ခြင်း
function filterHotels() {
  const query = locationInputEl.value.trim().toLowerCase();

  const filtered = hotelsData.filter(
    (hotel) =>
      hotel.name.toLowerCase().includes(query) ||
      hotel.location.toLowerCase().includes(query)
  );

  renderHotels(filtered);
}

setDefaultDates();
renderHotels(hotelsData);

searchFormEl.addEventListener("submit", (e) => {
  e.preventDefault();
  filterHotels();
});

// Guests သို့မဟုတ် date ပြောင်းလိုက်တိုင်း Book Now link query parameter များ update လုပ်ခြင်း
[guestsSelectEl, checkinInputEl, checkoutInputEl].forEach((el) => {
  if (el) {
    el.addEventListener("change", filterHotels);
  }
});