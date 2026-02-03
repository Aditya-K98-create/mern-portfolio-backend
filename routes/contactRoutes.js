const router = require("express").Router();
const Contact = require("../models/Contact");

// SAVE contact message
router.post("/", async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();
    res.json({ message: "Message sent successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;
