import { Resend } from "resend";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    try {
        const { name, email, message } = req.body || {};

        if (!name?.trim() || !email?.trim() || !message?.trim()) {
            return res.status(400).json({
                error: "Name, email, and message are required.",
            });
        }

        if (!EMAIL_RE.test(email.trim())) {
            return res.status(400).json({
                error: "Please enter a valid email address.",
            });
        }

        const apiKey = process.env.RESEND_API_KEY;
        if (!apiKey) {
            return res.status(503).json({
                fallback: true,
                error: "Server email key not set; using direct relay fallback.",
            });
        }

        const resend = new Resend(apiKey);

        const { data, error } = await resend.emails.send({
            from: "Krishna Portfolio <onboarding@resend.dev>",
            to: ["krishna.d.ghodake@gmail.com"],
            replyTo: email.trim(),
            subject: `New Portfolio Message from ${name.trim()}`,
            text: `New message from your portfolio.\n\nName: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`,
        });

        if (error) {
            console.error("Resend error:", error);
            return res.status(500).json({
                fallback: true,
                error: error.message || "Failed to send email.",
            });
        }

        return res.status(200).json({
            success: true,
            id: data?.id,
        });
    } catch (error) {
        console.error("Contact API error:", error);
        return res.status(500).json({
            fallback: true,
            error: error.message || "Something went wrong.",
        });
    }
}