const BGS_API = "https://bgs-unified-backend.onrender.com";


export async function bgsCompanySignup(payload) {
  const res = await fetch(`${BGS_API}/api/company/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Signup failed");
  return data;
}

export async function bgsMarketplaceOrder(payload) {
  const res = await fetch(`${BGS_API}/api/marketplace/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Order failed");
  return data;
}
