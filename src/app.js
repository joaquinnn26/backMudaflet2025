import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";
import bodyParser from "body-parser";
import path from "path";
import config from "./config/config.js";

const app = express();

// Middlewares
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
// Configuración de variables de entorno
const PORT = process.env.PORT || 3000;

// Levantar servidor
app.listen(PORT, () => {
    console.log(`Servidor escuchando en puerto ${PORT}`);
});
app.post('/api/mudanza', async (req, res) => {
    const { nombre, email, telefono, origen, destino, fecha, cupon, detalle } = req.body;

    if (!nombre ||!email ||!telefono || !origen || !destino || !fecha ||!detalle) {
        return res.status(400).json({ error: 'Faltan datos obligatorios.' });
    }

    try {
        console.log("USER:", config.gmail_nodemailer);
console.log("PASS:", config.pass_nodemailer ? "OK" : "NO PASS");
        // Configuración del transporte de correo
        const transporter = nodemailer.createTransport({
          service: "gmail",
  auth: {
    user: config.gmail_nodemailer,
    pass: config.pass_nodemailer
  }
        });

        // Email que se enviará
        const mailOptions = {
            from: `"Mudaflet Web" <${process.env.EMAIL_USER}>`,
            to: process.env.DESTINO_EMAIL,
            subject: 'Nueva solicitud de mudanza',
            html: `
                <h3>Datos de la mudanza</h3>
                <p><b>Nombre:</b> ${nombre}</p>
                <p><b>Email:</b> ${email }</p>
                <p><b>Teléfono:</b> ${telefono}</p>
                <p><b>Origen:</b> ${origen}</p>
                <p><b>Destino:</b> ${destino}</p>
                <p><b>Fecha:</b> ${fecha}</p>
                <p><b>Cupón:</b> ${cupon || 'No ingresado'}</p>
                <p><b>Detalle:</b> ${detalle }</p>
            `
        };

        await transporter.sendMail(mailOptions);
        res.json({ok:true, success: 'Formulario enviado con éxito.' });

    } catch (error) {
        console.error(error);
        res.status(500).json({ ok:false, error: 'Error al enviar el correo.' });
    }
});

