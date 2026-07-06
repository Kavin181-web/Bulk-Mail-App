const express = require("express");
const nodemailer = require("nodemailer");
const Email = require("../models/Email");

const router = express.Router();

router.post("/send", async (req, res) => {
  const { subject, body, recipients } = req.body;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: recipients.join(","),
      subject,
      text: body,
    });

    // const emailRecord = new Email({
    //   subject,
    //   body,
    //   recipients,
    //   status: "Success",
    // });

    // await emailRecord.save();


    res.status(200).json({
      message: "Emails Sent Successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed To Send Email",
    });
  }
});

router.get("/history", async (req, res) => {
  try {
    const emails = await Email.find().sort({ sentAt: -1 });

    res.json(emails);
  } catch (error) {
    res.status(500).json({
      message: "Failed To Fetch History",
    });
  }
});

module.exports = router;