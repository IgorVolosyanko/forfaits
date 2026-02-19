const URL = "http://localhost:5001/forfaits";

export const getForfaits = async () => fetch(URL).then((res) => res.json());

export const addForfait = async (forfait) =>
  fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(forfait),
  });

export const deleteForfait = async (id) =>
  fetch(`${URL}/${id}`, { method: "DELETE" });

export const updateForfait = async (forfait) =>
  fetch(`${URL}/${forfait.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(forfait),
  });
