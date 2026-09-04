import { Router, type IRouter } from "express";
import { SubmitLeadBody } from "@workspace/api-zod";

const router: IRouter = Router();

type ApplyWebhookPayload = {
  name: string;
  email: string;
  phone: string;
  company: string;
  operatorType: string;
  industry: string;
  interestedIn: string;
  submittedAt: string;
  sourcePage: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
};

function stringField(fields: Record<string, unknown>, key: string): string {
  const value = fields[key];
  return typeof value === "string" ? value : "";
}

function toApplyPayload(fields: Record<string, unknown>): ApplyWebhookPayload {
  return {
    name: stringField(fields, "name"),
    email: stringField(fields, "email"),
    phone: stringField(fields, "phone"),
    company: stringField(fields, "company"),
    operatorType: stringField(fields, "operatorType"),
    industry: stringField(fields, "industry"),
    interestedIn: stringField(fields, "interestedIn"),
    submittedAt: new Date().toISOString(),
    sourcePage: stringField(fields, "sourcePage") || "/apply",
    utmSource: stringField(fields, "utmSource"),
    utmMedium: stringField(fields, "utmMedium"),
    utmCampaign: stringField(fields, "utmCampaign"),
  };
}

router.post("/leads", async (req, res) => {
  const parsed = SubmitLeadBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  const requestPayload = parsed.data;
  const payload =
    requestPayload.source === "apply"
      ? toApplyPayload(requestPayload.fields)
      : requestPayload;
  const submittedAt =
    requestPayload.source === "apply"
      ? (payload as ApplyWebhookPayload).submittedAt
      : new Date().toISOString();

  req.log.info(
    { submittedAt, source: requestPayload.source, payload },
    "LEAD SUBMISSION RECEIVED",
  );

  if (requestPayload.source === "apply") {
    const webhookUrl = process.env["VITE_LEAD_WEBHOOK_URL"];

    if (!webhookUrl) {
      req.log.warn(
        { submittedAt, payload },
        "LEAD WEBHOOK UNCONFIGURED — submission preserved in server logs",
      );
    } else {
      try {
        const webhookResponse = await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (!webhookResponse.ok) {
          const responseText = await webhookResponse.text();
          req.log.error(
            {
              submittedAt,
              status: webhookResponse.status,
              statusText: webhookResponse.statusText,
              responseText,
              payload,
            },
            "LEAD WEBHOOK FAILED — applicant still shown success",
          );
        } else {
          req.log.info(
            { submittedAt, status: webhookResponse.status },
            "Lead forwarded to configured webhook",
          );
        }
      } catch (err) {
        req.log.error(
          { err, submittedAt, payload },
          "LEAD WEBHOOK FAILED — applicant still shown success",
        );
      }
    }
  } else {
    const webhookUrl = process.env["GHL_WEBHOOK_URL"];
    if (!webhookUrl) {
      req.log.warn(
        { submittedAt, payload },
        "Legacy lead webhook unconfigured — submission preserved in server logs",
      );
      res.json({ ok: true });
      return;
    }

    try {
      const webhookResponse = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!webhookResponse.ok) {
        req.log.error(
          {
            submittedAt,
            status: webhookResponse.status,
            statusText: webhookResponse.statusText,
            payload,
          },
          "Legacy lead webhook failed — applicant still shown success",
        );
      }
    } catch (err) {
      req.log.error(
        { err, submittedAt, payload },
        "Legacy lead webhook failed — applicant still shown success",
      );
    }
  }

  res.json({ ok: true });
});

export default router;
