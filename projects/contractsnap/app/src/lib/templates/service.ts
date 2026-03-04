import type { ContractTemplate } from "./index";

export const serviceTemplate: ContractTemplate = {
  type: "service",
  name: "Freelance Service Agreement",
  description: "Define scope, deliverables, and payment",
  icon: "FileText",
  sections: [
    {
      id: "project",
      title: "Project Details",
      fields: [
        {
          name: "project_name",
          label: "Project Name",
          type: "text",
          placeholder: "e.g., Website Redesign for Acme Corp",
          required: true,
        },
        {
          name: "description",
          label: "Project Description",
          type: "textarea",
          placeholder: "Describe the project scope and what will be done...",
          required: true,
        },
        {
          name: "deliverables",
          label: "Deliverables",
          type: "textarea",
          placeholder: "List each deliverable on a new line:\n- Homepage design\n- 5 inner pages\n- Mobile responsive layout",
          required: true,
          hint: "List specific items the client will receive",
        },
      ],
    },
    {
      id: "timeline",
      title: "Timeline",
      fields: [
        {
          name: "start_date",
          label: "Start Date",
          type: "date",
          required: true,
        },
        {
          name: "end_date",
          label: "End Date",
          type: "date",
          required: true,
        },
      ],
    },
    {
      id: "payment",
      title: "Payment Terms",
      fields: [
        {
          name: "total_amount",
          label: "Total Project Amount",
          type: "currency",
          placeholder: "5000",
          required: true,
        },
        {
          name: "payment_schedule",
          label: "Payment Schedule",
          type: "select",
          required: true,
          options: [
            { label: "100% upfront", value: "100-upfront" },
            { label: "50% upfront, 50% on completion", value: "50-50" },
            { label: "33% upfront, 33% midpoint, 34% completion", value: "33-33-34" },
            { label: "25% upfront, 75% on completion", value: "25-75" },
            { label: "100% on completion", value: "100-completion" },
          ],
          hint: "When payments are due",
        },
        {
          name: "late_penalty",
          label: "Late Payment Penalty",
          type: "text",
          placeholder: "e.g., 1.5% per month on overdue balance",
          required: false,
          hint: "Optional penalty for late payments",
        },
      ],
    },
    {
      id: "terms",
      title: "Additional Terms",
      fields: [
        {
          name: "cancellation_notice_days",
          label: "Cancellation Notice Period (days)",
          type: "number",
          placeholder: "14",
          required: false,
          defaultValue: 14,
          hint: "How many days notice to cancel the agreement",
        },
        {
          name: "revisions",
          label: "Number of Revisions Included",
          type: "number",
          placeholder: "2",
          required: false,
          defaultValue: 2,
          hint: "How many rounds of revisions are included in the price",
        },
      ],
    },
  ],
  generateContent(data, provider, client) {
    const amount = data.total_amount as number;
    const schedule = data.payment_schedule as string;
    const deliverables = (data.deliverables as string).split("\n").filter(Boolean);
    const revisions = (data.revisions as number) || 2;
    const cancelDays = (data.cancellation_notice_days as number) || 14;

    const paymentDetails = getPaymentScheduleText(schedule, amount);

    return [
      {
        heading: "PARTIES",
        paragraphs: [
          `This Freelance Service Agreement ("Agreement") is entered into as of the date of last signature below, by and between:`,
          `${provider.business} ("Service Provider"), with principal address at ${provider.address || "[Address]"}, email: ${provider.email}`,
          `${client.name}${client.company ? ` of ${client.company}` : ""} ("Client"), email: ${client.email || "[Email]"}`,
        ],
      },
      {
        heading: "SCOPE OF WORK",
        paragraphs: [
          `Project: ${data.project_name}`,
          data.description as string,
          `Project Period: ${data.start_date} to ${data.end_date}`,
        ],
      },
      {
        heading: "DELIVERABLES",
        paragraphs: [
          `The Service Provider shall deliver the following:`,
          ...deliverables.map((d) => `• ${d.replace(/^[-•*]\s*/, "")}`),
          `The Client is entitled to ${revisions} round(s) of revisions per deliverable. Additional revisions may be billed separately at the Service Provider's standard hourly rate.`,
        ],
      },
      {
        heading: "PAYMENT TERMS",
        paragraphs: [
          `Total Project Fee: $${amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}`,
          paymentDetails,
          `All payments are due within 14 days of invoice date unless otherwise specified.`,
          data.late_penalty
            ? `Late Payment Penalty: ${data.late_penalty}`
            : `Late payments may be subject to a fee of 1.5% per month on the outstanding balance.`,
        ],
      },
      {
        heading: "INTELLECTUAL PROPERTY",
        paragraphs: [
          `Upon receipt of full payment, the Service Provider assigns all rights, title, and interest in the deliverables to the Client.`,
          `The Service Provider retains the right to display the work in their portfolio and promotional materials unless the Client provides written notice to the contrary.`,
          `Any pre-existing intellectual property of the Service Provider used in the deliverables remains the property of the Service Provider, with a perpetual, non-exclusive license granted to the Client.`,
        ],
      },
      {
        heading: "CONFIDENTIALITY",
        paragraphs: [
          `Both parties agree to keep confidential any proprietary information received during the course of this Agreement. This obligation survives the termination of this Agreement for a period of 24 months.`,
        ],
      },
      {
        heading: "TERMINATION",
        paragraphs: [
          `Either party may terminate this Agreement with ${cancelDays} days' written notice.`,
          `Upon termination, the Client shall pay for all work completed up to the date of termination. If the Client has made advance payments for work not yet completed, a prorated refund will be issued.`,
          `The Service Provider shall deliver all completed work to the Client upon termination.`,
        ],
      },
      {
        heading: "LIABILITY",
        paragraphs: [
          `The Service Provider's total liability under this Agreement shall not exceed the total project fee.`,
          `The Service Provider is not liable for any indirect, incidental, or consequential damages arising from the use of the deliverables.`,
        ],
      },
      {
        heading: "GENERAL PROVISIONS",
        paragraphs: [
          `This Agreement constitutes the entire agreement between the parties and supersedes all prior discussions and agreements.`,
          `Any amendments must be made in writing and signed by both parties.`,
          `This Agreement shall be governed by applicable law in the jurisdiction of the Service Provider.`,
        ],
      },
    ];
  },
};

function getPaymentScheduleText(schedule: string, amount: number): string {
  const fmt = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
  switch (schedule) {
    case "100-upfront":
      return `Payment: ${fmt(amount)} due upon signing.`;
    case "50-50":
      return `Payment Schedule:\n• ${fmt(amount * 0.5)} due upon signing (50%)\n• ${fmt(amount * 0.5)} due upon project completion (50%)`;
    case "33-33-34":
      return `Payment Schedule:\n• ${fmt(amount * 0.33)} due upon signing (33%)\n• ${fmt(amount * 0.33)} due at project midpoint (33%)\n• ${fmt(amount * 0.34)} due upon completion (34%)`;
    case "25-75":
      return `Payment Schedule:\n• ${fmt(amount * 0.25)} due upon signing (25%)\n• ${fmt(amount * 0.75)} due upon project completion (75%)`;
    case "100-completion":
      return `Payment: ${fmt(amount)} due upon project completion.`;
    default:
      return `Payment: ${fmt(amount)} as agreed between parties.`;
  }
}
