import { Router, type IRouter } from "express";
import { SubmitLeadBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/leads", async (req, res) => {
  const parsed = SubmitLeadBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  const payload = parsed.data;
  const webhookUrl = process.env["GHL_WEBHOOK_URL"];

  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      req.log.error({ err }, "Failed to forward lead to GHL webhook");
    }
  } else {
    req.log.info({ payload }, "GHL_WEBHOOK_URL not set — logging lead payload");
  }

  res.json({ ok: true });
});

export default router;
