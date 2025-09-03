const API_URL = "https://climaticpro-backend.onrender.com/api";

export async function getCustomers() {
  const res = await fetch(`${API_URL}/customers`);
  return res.json();
}

export async function getPlants() {
  const res = await fetch(`${API_URL}/plants`);
  return res.json();
}

export async function addStamp(employee, action) {
  const res = await fetch(`${API_URL}/stamps`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ employee, action })
  });
  return res.json();
}
