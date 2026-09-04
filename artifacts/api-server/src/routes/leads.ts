import { Router, type IRouter } from "express";
import { ReplitConnectors } from "@replit/connectors-sdk";
import { SubmitLeadBody } from "@workspace/api-zod";

const router: IRouter = Router();

type LeadPayload = Record<string, unknown> & {
  formName: string;
  email: string;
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

function toLeadPayload(
  source: "apply" | "calculator" | "simulator",
  fields: Record<string, unknown>,
): LeadPayload {
  return {
    ...fields,
    formName: stringField(fields, "formName") || source,
    email: stringField(fields, "email"),
    submittedAt: new Date().toISOString(),
    sourcePage: stringField(fields, "sourcePage"),
    utmSource: stringField(fields, "utmSource"),
    utmMedium: stringField(fields, "utmMedium"),
    utmCampaign: stringField(fields, "utmCampaign"),
  };
}

function formatLeadEmail(payload: LeadPayload): string {
  const fields = Object.entries(payload).map(([key, value]) => {
    const display = value === "" || value == null ? "(none)" : String(value);
    return `${key}: ${display}`;
  });
  return [`New Revryze lead: ${payload.formName}`, "", ...fields].join("\n");
}

async function sendLeadEmail(
  payload: LeadPayload,
): Promise<{ ok: true; status: number } | { ok: false; status: number; responseText: string }> {
  const connectors = new ReplitConnectors();
  const send = async (from: string) => {
    const response = await connectors.proxy("resend", "/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: ["sales@revryze.com"],
        ...(payload.email ? { reply_to: payload.email } : {}),
        subject: `New Revryze lead: ${payload.formName}`,
        text: formatLeadEmail(payload),
      }),
    });
    const responseText = await response.text();
    return { response, responseText };
  };

  let result = await send("Revryze Applications <applications@revryze.com>");
  if (!result.response.ok) {
    result = await send("Revryze Applications <onboarding@resend.dev>");
  }

  if (!result.response.ok) {
    return {
      ok: false,
      status: result.response.status,
      responseText: result.responseText,
    };
  }

  return { ok: true, status: result.response.status };
}

router.post("/leads", async (req, res) => {
  const parsed = SubmitLeadBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  const requestPayload = parsed.data;
  const payload = toLeadPayload(requestPayload.source, requestPayload.fields);
  const submittedAt = payload.submittedAt;

  req.log.info(
    { submittedAt, source: requestPayload.source, payload },
    "LEAD SUBMISSION RECEIVED",
  );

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

  try {
    const emailResult = await sendLeadEmail(payload);
    if (emailResult.ok) {
      req.log.info(
        { submittedAt, status: emailResult.status, to: "sales@revryze.com" },
        "Lead notification email sent",
      );
    } else {
      req.log.error(
        {
          submittedAt,
          status: emailResult.status,
          responseText: emailResult.responseText,
          payload,
        },
        "LEAD EMAIL FAILED — applicant still shown success",
      );
    }
  } catch (err) {
    req.log.error(
      { err, submittedAt, payload },
      "LEAD EMAIL FAILED — applicant still shown success",
    );
  }

  res.json({ ok: true });
});

export default router;
