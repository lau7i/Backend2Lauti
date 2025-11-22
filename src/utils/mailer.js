const nodemailer = require("nodemailer");
const config = require("../config/config");

const transport = nodemailer.createTransport({
  service: "gmail",
  port: 587,
  auth: {
    user: config.emailUser,
    pass: config.emailPass,
  },
});

const sendMail = async (to, subject, html) => {
  return await transport.sendMail({
    from: "Ecommerce <noreply@ecommerce.com>",
    to,
    subject,
    html,
  });
};

module.exports = { sendMail };
