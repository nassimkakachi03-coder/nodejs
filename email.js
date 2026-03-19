const nodemailer = require("nodemailer");

// Générer des adresses aléatoires pour l'exemple
const randomUser = Math.random().toString(36).substring(2, 8); // ex: "k3f9q1"
const fromEmail = `${randomUser}@example.com`;
const toEmail = `dest-${randomUser}@example.com`;

// Configurer un transporteur "test" (Ethereal Email)
async function sendTestEmail() {
    // Crée un compte test gratuit
    let testAccount = await nodemailer.createTestAccount();

    // Transporteur utilisant le compte de test
    let transporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        auth: {
            user: testAccount.user,
            pass: testAccount.pass,
        },
    });

    // Contenu du mail
    let mailOptions = {
        from: fromEmail,
        to: toEmail,
        subject: "Test Node.js - email aléatoire",
        text: `Salut ! Ceci est un email aléatoire pour ${toEmail}`,
    };

    // Envoi
    let info = await transporter.sendMail(mailOptions);

    console.log("Email envoyé ! URL de prévisualisation :", nodemailer.getTestMessageUrl(info));
}

sendTestEmail().catch(console.error);