import { Router, type IRouter } from "express";
import type { Logger } from "pino";
import { SubmitLeadBody } from "@workspace/api-zod";

const router: IRouter = Router();

// Fire-and-forget POST of the lead payload to a configured destination.
// Never throws — a single failed destination must not break the response
// to the visitor or stop the other destinations from receiving the lead.
async function forwardLead(url: string, payload: unknown, label: string, log: Logger) {
  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch (err) {
    log.error({ err }, `Failed to forward lead to ${label}`);
  }
}

router.post("/leads", async (req, res) => {
  const parsed = SubmitLeadBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  const payload = parsed.data;
  const ghlWebhookUrl = process.env["GHL_WEBHOOK_URL"];
  const n8nWebhookUrl = process.env["N8N_WEBHOOK_URL"];

  const forwards: Promise<void>[] = [];

  // CRM: forward the lead to GoHighLevel (unchanged behavior).
  if (ghlWebhookUrl) {
    forwards.push(forwardLead(ghlWebhookUrl, payload, "GHL webhook", req.log));
  }

  // Email notification: forward to n8n, which emails the lead to the inbox.
  if (n8nWebhookUrl) {
    forwards.push(forwardLead(n8nWebhookUrl, payload, "n8n webhook", req.log));
  }

  if (forwards.length === 0) {
    req.log.info({ payload }, "No lead webhooks configured — logging lead payload");
  } else {
    await Promise.all(forwards);
  }

  res.json({ ok: true });
});

export default router;
