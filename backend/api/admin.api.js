export function adminLogin(req, res) {
  const { key } = req.body;

  if (!key) {
    return res.status(400).json({ error: "Key required" });
  }

  if (key !== process.env.ADMIN_KEY) {
    return res.status(401).json({ error: "Invalid admin key" });
  }

  // simple token (good enough for this project)
  const token = Buffer.from(key + Date.now()).toString("base64");

  res.json({
    success: true,
    token
  });
}
