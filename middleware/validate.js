module.exports = (req, res, next) => {
  const forbidden = ["DROP", "DELETE FROM", "<script>"];

  const body = JSON.stringify(req.body).toUpperCase();

  for (let word of forbidden) {
    if (body.includes(word)) {
      return res.status(400).json({
        success: false,
        message: "Malicious request blocked"
      });
    }
  }

  next();
};