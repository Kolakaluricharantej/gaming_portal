export function sendNotification(userId, message) {
  console.log("Notification");

  console.log("User:", userId);
  console.log("Message:", message);

  return {
    userId,
    message,
    sent: true,
  };
}