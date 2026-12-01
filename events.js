
import { supabase } from "./supabase.js";

async function loadEvents() {
  const eventContainer = document.getElementById("live-events");

  if (!eventContainer) return;

  eventContainer.innerHTML = "<p>Loading events...</p>";

  const { data, error } = await supabase
    .from("events")
    .select("*")
    .eq("status", "approved")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Events error:", error);
    eventContainer.innerHTML = "<p>Unable to load events right now.</p>";
    return;
  }

  if (!data || data.length === 0) {
    eventContainer.innerHTML = "<p>No approved events yet. Check back soon!</p>";
    return;
  }

  eventContainer.innerHTML = data.map(event => `
    <article class="event-card">
      <h3>${escapeHTML(event.title)}</h3>
      <p>${escapeHTML(event.description || "")}</p>
      <p><strong>Category:</strong> ${escapeHTML(event.category || "General")}</p>
      <p><strong>Date:</strong> ${escapeHTML(event.event_date || "To be announced")}</p>
      <p><strong>Venue:</strong> ${escapeHTML(event.venue || "To be announced")}</p>
      <p><strong>County:</strong> ${escapeHTML(event.venue_county || "Kenya")}</p>
    </article>
  `).join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

loadEvents();
