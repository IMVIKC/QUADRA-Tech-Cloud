import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes
  app.post("/api/contact", async (req, res) => {
    const { nombre, puesto, empresa, email, telefono, mensaje } = req.body;
    
    console.log("Form submission received:", { nombre, puesto, empresa, email, telefono, mensaje });

    const formId = process.env.FORMSPREE_FORM_ID || "mzdkdzvy";

    if (formId && !formId.includes("your_form_id")) {
      try {
        // Simulate sending WhatsApp message
        console.log(`[WhatsApp Simulation] Sending to ${telefono}: "Hola ${nombre}, hemos recibido tu información en QUADRA Tech Cloud. Un asesor se pondrá en contacto contigo pronto."`);

        const response = await fetch(`https://formspree.io/f/${formId}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify({
            nombre,
            puesto,
            empresa,
            email,
            telefono,
            mensaje,
            _subject: `Nuevo Lead: ${empresa} - ${nombre}`
          }),
        });

        if (response.ok) {
          const waMsg = encodeURIComponent(`Hola ${nombre}, hemos recibido tu información en QUADRA Tech Cloud. Un asesor se pondrá en contacto contigo pronto.`);
          const whatsappUrl = `https://wa.me/${telefono.replace(/\D/g, '')}?text=${waMsg}`;
          
          return res.json({ 
            status: "ok", 
            message: "Message sent via Formspree",
            whatsappUrl 
          });
        } else {
          const errorData = await response.json();
          console.error("Formspree error:", errorData);
          return res.status(500).json({ status: "error", message: "Formspree submission failed" });
        }
      } catch (error) {
        console.error("Error sending to Formspree:", error);
        return res.status(500).json({ status: "error", message: "Internal server error" });
      }
    } else {
      console.warn("FORMSPREE_FORM_ID not configured. Data only logged to console.");
      const waMsg = encodeURIComponent(`Hola ${nombre}, hemos recibido tu información en QUADRA Tech Cloud. Un asesor se pondrá en contacto contigo pronto.`);
      const whatsappUrl = `https://wa.me/${telefono.replace(/\D/g, '')}?text=${waMsg}`;
      
      return res.json({ 
        status: "ok", 
        message: "Message logged (Formspree not configured)",
        whatsappUrl 
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
