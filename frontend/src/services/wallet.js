import api from "./api";

export async function getWallet() {
  const response = await api.get("/wallet");

  return response.data;
}

export async function addMoney(amount) {
  const response = await api.post("/wallet/add-money", {
    amount,
  });

  return response.data;
}

export async function withdrawMoney(amount) {
  const response = await api.post("/wallet/withdraw", {
    amount,
  });

  return response.data;
}