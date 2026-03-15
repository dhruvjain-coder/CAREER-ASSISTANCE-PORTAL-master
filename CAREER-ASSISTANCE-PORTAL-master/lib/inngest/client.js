import { Inngest } from "inngest";

export const inngest = new Inngest({
  id: "Carrer Guider", // Unique app ID
  name: "Carrer Guider ",
  credentials: {
    gemini: {
      apiKey: process.env.GEMINI_API_KEY,
    },
  },
});