const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 3;
const ipHits = new Map();

function getClientIp(req) {
    const forwarded = req.headers?.["x-forwarded-for"];
    if (typeof forwarded === "string" && forwarded.trim()) {
        return forwarded.split(",")[0].trim();
    }
    const realIp = req.headers?.["x-real-ip"];
    if (typeof realIp === "string" && realIp.trim()) {
        return realIp.trim();
    }
    return req.socket?.remoteAddress || "unknown";
}

function checkRateLimit(ip, now = Date.now()) {
    if (ipHits.size > 500) {
        for (const [key, timestamps] of ipHits.entries()) {
            const fresh = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
            if (fresh.length === 0) ipHits.delete(key);
            else ipHits.set(key, fresh);
        }
    }

    const recent = (ipHits.get(ip) || []).filter(
        (t) => now - t < RATE_LIMIT_WINDOW_MS
    );
    if (recent.length >= RATE_LIMIT_MAX) {
        const retryAfterSec = Math.max(
            1,
            Math.ceil((RATE_LIMIT_WINDOW_MS - (now - recent[0])) / 1000)
        );
        ipHits.set(ip, recent);
        return { limited: true, retryAfterSec };
    }

    recent.push(now);
    ipHits.set(ip, recent);
    return { limited: false };
}

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    try {
        const { name, email, message, website } = req.body || {};

        // Silent honeypot trap: bots fill hidden fields; skip Resend cleanly
        if (typeof website === "string" && website.trim().length > 0) {
            return res.status(200).json({ success: true });
        }

        const trimmedName = typeof name === "string" ? name.trim() : "";
        const trimmedEmail = typeof email === "string" ? email.trim() : "";
        const trimmedMessage = typeof message === "string" ? message.trim() : "";

        if (!trimmedName || !trimmedEmail || !trimmedMessage) {
            return res.status(400).json({
                error: "Name, email, and message are required.",
            });
        }

        if (
            trimmedName.length > 120 ||
            trimmedEmail.length > 160 ||
            trimmedMessage.length > 4000
        ) {
            return res.status(400).json({
                error: "Input exceeds maximum allowed length.",
            });
        }

        if (!EMAIL_RE.test(trimmedEmail)) {
            return res.status(400).json({
                error: "Please enter a valid email address.",
            });
        }

        const clientIp = getClientIp(req);
        const limitState = checkRateLimit(clientIp);
        if (limitState.limited) {
            res.setHeader("Retry-After", String(limitState.retryAfterSec));
            return res.status(429).json({
                error: "Too many messages sent. Please wait a few minutes or email directly.",
            });
        }

        const apiKey = process.env.RESEND_API_KEY;
        if (!apiKey) {
            return res.status(503).json({
                error: "Email service is not configured yet.",
            });
        }

        const { Resend } = await import("resend");
        const resend = new Resend(apiKey);

        const { data, error } = await resend.emails.send({
            from: "Krishna Portfolio <onboarding@resend.dev>",
            to: ["krishna.d.ghodake@gmail.com"],
            replyTo: trimmedEmail,
            subject: `New Portfolio Message from ${trimmedName}`,
            text: `New message from your portfolio.\n\nName: ${trimmedName}\nEmail: ${trimmedEmail}\n\nMessage:\n${trimmedMessage}`,
        });

        if (error) {
            console.error("Resend error:", error);
            return res.status(500).json({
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
            error: error.message || "Something went wrong.",
        });
    }
}