const express = require("express");
const nodemailer = require("nodemailer");
require("dotenv").config();

const app = express();
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

app.post("/send", async (req, res) => {
  const { to, message } = req.body;

  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject: "Automailbot Message",
    text: message
  });

  res.send("Email sent successfully ✅");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
