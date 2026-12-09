export default function errorMiddleware(error, req, res, next) {
  console.log("Server error:", error.message);

  res.status(500).json({
    message: "Something went wrong on server",
  });
}