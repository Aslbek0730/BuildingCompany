import ContactRequest from "../models/ContactRequest.js";
import { contactSchema } from "../utils/validation.js";
import { sendMail } from "../services/emailService.js";

export const createContact = async (req, res, next) => {
  try {
    const data = contactSchema.parse(req.body);
    const item = await ContactRequest.create(data);

    await sendMail({
      to: process.env.NOTIFY_EMAIL || process.env.SMTP_USER,
      subject: "New contact request",
      html: `<p>New contact from ${item.name} (${item.email})</p><p>${item.message}</p>`
    });

    res.status(201).json({ message: "Request received" });
  } catch (err) {
    next(err);
  }
};

export const listContacts = async (req, res, next) => {
  try {
    const items = await ContactRequest.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    next(err);
  }
};

export const updateContactStatus = async (req, res, next) => {
  try {
    const allowed = ["new", "in-progress", "done"];
    if (!allowed.includes(req.body.status)) {
      return res.status(400).json({ message: "Invalid status" });
    }
    const item = await ContactRequest.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!item) {
      return res.status(404).json({ message: "Contact request not found" });
    }
    res.json(item);
  } catch (err) {
    next(err);
  }
};
