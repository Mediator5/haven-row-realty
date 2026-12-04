import type { Field } from "./LeadForm";

export const consultationFields: Field[] = [
  { name: "name", label: "Your name", required: true, autoComplete: "name", half: true },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", half: true, placeholder: "(555) 000-0000" },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
  {
    name: "timeline",
    label: "When would you like to move?",
    type: "select",
    options: ["As soon as possible", "In 1–3 months", "In 3–6 months", "In 6–12 months", "Just exploring"],
    half: true,
    required: true,
  },
  {
    name: "preapproved",
    label: "Pre-approved for a loan?",
    type: "select",
    options: ["Yes", "Not yet", "Not sure what that means"],
    half: true,
    required: true,
  },
  { name: "message", label: "Anything we should know?", type: "textarea", rows: 3, placeholder: "Neighborhoods you like, school needs, a growing family…" },
];

export const tourFields: Field[] = [
  { name: "name", label: "Your name", required: true, autoComplete: "name" },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email", half: true },
  { name: "phone", label: "Phone", type: "tel", required: true, autoComplete: "tel", half: true },
  { name: "date", label: "Preferred date", type: "date", half: true, required: true },
  {
    name: "time",
    label: "Time of day",
    type: "select",
    options: ["Morning (9–12)", "Afternoon (12–4)", "Evening (4–7)"],
    half: true,
    required: true,
  },
  { name: "tourType", label: "Tour type", type: "select", options: ["In person", "Live video tour"], defaultValue: "In person" },
];

export const valuationFields: Field[] = [
  { name: "address", label: "Property address", required: true, autoComplete: "street-address", placeholder: "123 Main Street" },
  { name: "beds", label: "Bedrooms", type: "select", options: ["1", "2", "3", "4", "5+"], half: true, required: true },
  {
    name: "timeline",
    label: "When might you sell?",
    type: "select",
    options: ["In the next 3 months", "3–6 months", "6–12 months", "Just curious"],
    half: true,
    required: true,
  },
  { name: "name", label: "Your name", required: true, autoComplete: "name", half: true },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", half: true },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
  { name: "buyingNext", label: "Buying your next home too?", type: "select", options: ["Yes, with Haven Row", "Maybe", "No"] },
];

export const playbookFields: Field[] = [
  { name: "name", label: "First name", required: true, autoComplete: "given-name", half: true },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email", half: true },
];

export const contactFields: Field[] = [
  { name: "name", label: "Your name", required: true, autoComplete: "name", half: true },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", half: true },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
  {
    name: "topic",
    label: "What can we help with?",
    type: "select",
    options: ["Buying my first home", "Moving up to a bigger home", "Selling my home", "Down payment assistance", "Something else"],
    required: true,
  },
  { name: "message", label: "Message", type: "textarea", required: true, rows: 4 },
];
