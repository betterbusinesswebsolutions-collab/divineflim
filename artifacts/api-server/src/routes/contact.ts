import { Router, type IRouter } from "express";
import { db, contactsTable, newsletterTable } from "@workspace/db";
import { SubmitContactBody, SubmitContactResponse, SubscribeNewsletterBody, SubscribeNewsletterResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/contact", async (req, res) => {
  const body = SubmitContactBody.parse(req.body);
  await db.insert(contactsTable).values({
    name: body.name,
    email: body.email,
    phone: body.phone ?? null,
    service: body.service ?? null,
    message: body.message,
  });
  const data = SubmitContactResponse.parse({ success: true, message: "Thank you! We'll be in touch soon." });
  res.json(data);
});

router.post("/newsletter", async (req, res) => {
  const body = SubscribeNewsletterBody.parse(req.body);
  await db.insert(newsletterTable).values({ email: body.email }).onConflictDoNothing();
  const data = SubscribeNewsletterResponse.parse({ success: true, message: "You're subscribed!" });
  res.json(data);
});

export default router;
