import { inngest } from "./client";

export const helloWorld = inngest.createFunction(
  {
    id: "hello-world",
    name: "Hello World",
    triggers: [{ event: "careerverse/hello-world" }],//UPDATED VERSION MAI TRIGGERS CONFIG KE ARGUMENT MAI HI JAYEGA NA HI ALG SE ARGUMENT BANEGA
  },

  async ({ event, step }) => {
    await step.sleep("wait-a-moment", "1s");
    return { message: `Hello ${event.data.email}!` };
  },
);
