// nodemailer is loaded dynamically so missing SMTP env never crashes startup.

export type SendCareersNotificationEmailInput = {
  to: string[];
  fullName: string;
  email: string;
  phone?: string | null;
  city?: string | null;
  position: string;
  experience?: string | null;
  coverLetter?: string | null;
  resumeFile?: string | null;
};

export type SendLeadEmailInput = {
  referenceNumber?: string | null;
  name: string;
  email: string;
  phone?: string | null;
  subject?: string | null;
  source?: string | null;
  message?: string | null;
  utmSource?: string | null;
  utmMedium?: string | null;
  utmCampaign?: string | null;
};

export function getSmtpConfig() {
  // Default to Company Google Mail (Gmail SMTP) when SMTP_USER + App Password are provided
  const host = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const portRaw = process.env.SMTP_PORT?.trim() || "587";
  const user = process.env.SMTP_USER?.trim() || "";
  const pass = process.env.SMTP_PASSWORD?.trim() || "";
  const adminTo = process.env.ADMIN_EMAIL?.trim() || user || "info@nawinseducation.com";
  const from = user || adminTo;
  const parsedPort = Number(portRaw);
  const port = Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 587;
  const isPlaceholder =
    !pass || pass === "your-app-password" || pass.startsWith("your-");

  return {
    host,
    port,
    secure: port === 465,
    user,
    pass,
    from,
    adminTo,
    configured: Boolean(host && user && !isPlaceholder),
  };
}

export function getSmtpStatus() {
  const cfg = getSmtpConfig();
  return {
    configured: cfg.configured,
    host: cfg.host || "(not set)",
    port: cfg.port,
    user: cfg.user || "(not set)",
    adminTo: cfg.adminTo,
  };
}

function safeLogEmailError(err: unknown, context: string) {
  console.error(`[Email] ${context}`, err);
}

async function createSmtpTransporter() {
  const cfg = getSmtpConfig();
  if (!cfg.configured) return null;

  const nodemailer = (await import("nodemailer")) as any;
  const transporter = nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.secure,
    auth: {
      user: cfg.user,
      pass: cfg.pass,
    },
  });
  return { transporter, cfg };
}

function buildCareersSubject(position: string, fullName: string) {
  return `New Career Application - ${position} - ${fullName}`;
}

function buildCareersBody(input: SendCareersNotificationEmailInput) {
  const submittedAt = new Date().toISOString();

  return [
    "New Career Application Received",
    "",
    `Name: ${input.fullName}`,
    `Email: ${input.email}`,
    `Phone: ${input.phone || ""}`,
    `City: ${input.city || ""}`,
    `Position: ${input.position}`,
    `Experience: ${input.experience || ""}`,
    "",
    "Cover Letter:",
    `${input.coverLetter || ""}`,
    "",
    `Resume: ${input.resumeFile || ""}`,
    "",
    `Submitted At: ${submittedAt}`,
  ].join("\n");
}

export async function sendCareersNotificationEmail(
  input: SendCareersNotificationEmailInput
): Promise<boolean> {
  try {
    const setup = await createSmtpTransporter();
    if (!setup) {
      safeLogEmailError(
        { reason: "SMTP not configured" },
        "SMTP not configured; skipping careers email"
      );
      return false;
    }

    await setup.transporter.sendMail({
      from: setup.cfg.from,
      to: input.to.join(","),
      subject: buildCareersSubject(input.position, input.fullName),
      text: buildCareersBody(input),
    });
    return true;
  } catch (err) {
    safeLogEmailError(err, "sendCareersNotificationEmail failed");
    return false;
  }
}

/**
 * Send internal alert email to counselor / admin desk when a student or partner submits a lead.
 */
export async function sendLeadNotificationEmail(input: SendLeadEmailInput): Promise<boolean> {
  try {
    const setup = await createSmtpTransporter();
    if (!setup) {
      console.warn("[Email] SMTP not configured — skipping admin lead email");
      return false;
    }

    const utmLine = [input.utmSource, input.utmMedium, input.utmCampaign]
      .filter(Boolean)
      .join(" / ");

    const text = [
      "New Lead Received — Nawins Education",
      input.referenceNumber ? `Reference: ${input.referenceNumber}` : "",
      "",
      `Name: ${input.name}`,
      `Email: ${input.email}`,
      `Phone: ${input.phone || "Not provided"}`,
      `Subject / Interest: ${input.subject || "General Inquiry"}`,
      `Source: ${input.source || "Website"}`,
      utmLine ? `UTM Attribution: ${utmLine}` : "",
      "",
      "Details:",
      input.message || "(No additional message)",
      "",
      `Submitted At: ${new Date().toISOString()}`,
    ]
      .filter((line) => line !== undefined && line !== "")
      .join("\n");

    await setup.transporter.sendMail({
      from: `"Nawins Education Desk" <${setup.cfg.from}>`,
      to: setup.cfg.adminTo,
      replyTo: input.email !== "Not provided" ? input.email : undefined,
      subject: `[Nawins Lead${input.referenceNumber ? ` ${input.referenceNumber}` : ""}] ${input.subject || "New Enquiry"} — ${input.name}`,
      text,
    });
    return true;
  } catch (err) {
    safeLogEmailError(err, "sendLeadNotificationEmail failed");
    return false;
  }
}

/**
 * Send confirmation email to a student when SMTP is configured (skips synthetic referral addresses).
 */
export async function sendStudentConfirmationEmail(input: {
  name: string;
  email: string;
  subject?: string | null;
  referenceNumber?: string | null;
}): Promise<boolean> {
  if (!input.email || input.email.includes("@referral.")) return false;

  try {
    const setup = await createSmtpTransporter();
    if (!setup) return false;

    const firstName = input.name.split(" ")[0] || input.name;
    const text = [
      `Dear ${firstName},`,
      "",
      "Thank you for contacting Nawins Education — Global Education Consultants.",
      input.referenceNumber ? `Your Enquiry Reference Number is: ${input.referenceNumber}` : "",
      `We have received your request regarding "${input.subject || "Study Abroad Counselling"}".`,
      "A senior admissions counselor from our team will review your profile and reach out within 24 hours.",
      "",
      "Direct Helpline: +91 99437 38177 (India) | +44 77780 99414 (UK)",
      "Website: https://www.nawinseducation.com",
      "",
      "Warm regards,",
      "Nawins Education Admissions Desk",
    ]
      .filter(Boolean)
      .join("\n");

    await setup.transporter.sendMail({
      from: `"Nawins Education" <${setup.cfg.from}>`,
      to: input.email,
      subject: "We received your study abroad enquiry — Nawins Education",
      text,
    });
    return true;
  } catch (err) {
    safeLogEmailError(err, "sendStudentConfirmationEmail failed");
    return false;
  }
}
