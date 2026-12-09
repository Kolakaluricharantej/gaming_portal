export function isEmailValid(email) {
  return email.includes("@") && email.includes(".");
}

export function isPasswordValid(password) {
  return password.length >= 6;
}

export function isAmountValid(amount) {
  return Number(amount) > 0;
}