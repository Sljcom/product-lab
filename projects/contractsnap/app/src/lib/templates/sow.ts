import type { ContractTemplate } from "./index";

export const sowTemplate: ContractTemplate = {
  type: "sow",
  name: "Scope of Work",
  description: "Define project scope, deliverables, and milestones",
  icon: "ClipboardList",
  sections: [
    {
      id: "project",
      title: "Project Details",
      fields: [
        {
          name: "project_name",
          label: "Project Name",
          type: "text",
          placeholder: "e.g., E-Commerce Platform Redesign",
          required: true,
        },
        {
          name: "objective",
          label: "Project Objective",
          type: "text",
          placeholder: "e.g., Redesign and launch a modern e-commerce platform",
          required: true,
          hint: "A concise statement of what the project aims to achieve",
        },
        {
          name: "scope",
          label: "Scope of Work",
          type: "textarea",
          placeholder: "Describe the full scope of work to be performed...",
          required: true,
          hint: "Detailed description of all work included in this engagement",
        },
      ],
    },
    {
      id: "deliverables",
      title: "Deliverables & Milestones",
      fields: [
        {
          name: "deliverables",
          label: "Deliverables",
          type: "textarea",
          placeholder: "List each deliverable on a new line:\n- UX wireframes\n- Visual design mockups\n- Front-end development\n- QA testing report",
          required: true,
          hint: "Specific items or outputs the client will receive",
        },
        {
          name: "milestones",
          label: "Milestones",
          type: "textarea",
          placeholder: "List each milestone on a new line:\n- Discovery & research complete\n- Design approval\n- Development complete\n- Final delivery",
          required: true,
          hint: "Key checkpoints throughout the project",
        },
        {
          name: "timeline",
          label: "Overall Timeline",
          type: "text",
          placeholder: "e.g., 8 weeks from project kickoff",
          required: true,
          hint: "Expected duration or completion timeframe",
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
          placeholder: "10000",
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
      ],
    },
    {
      id: "additional",
      title: "Assumptions & Exclusions",
      fields: [
        {
          name: "assumptions",
          label: "Assumptions",
          type: "textarea",
          placeholder: "e.g., Client will provide all content and assets by agreed dates\nClient will designate a single point of contact",
          required: false,
          hint: "Conditions assumed to be true for this scope to be valid",
        },
        {
          name: "exclusions",
          label: "Exclusions",
          type: "textarea",
          placeholder: "e.g., Ongoing maintenance after launch\nThird-party integrations not listed in scope",
          required: false,
          hint: "Items explicitly not included in this engagement",
        },
      ],
    },
  ],
  generateContent(data, provider, client) {
    const amount = data.total_amount as number;
    const schedule = data.payment_schedule as string;
    const deliverables = (data.deliverables as string).split("\n").filter(Boolean);
    const milestones = (data.milestones as string).split("\n").filter(Boolean);
    const assumptions = data.assumptions as string | undefined;
    const exclusions = data.exclusions as string | undefined;

    const fmt = (n: number) =>
      `$${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;

    const paymentDetails = getSOWPaymentText(schedule, amount);

    const sections = [
      {
        heading: "PARTIES",
        paragraphs: [
          `This Scope of Work ("SOW") is entered into as of the date of last signature below, by and between:`,
          `${provider.business} ("Service Provider"), with principal address at ${provider.address || "[Address]"}, email: ${provider.email}`,
          `${client.name}${client.company ? ` of ${client.company}` : ""} ("Client"), email: ${client.email || "[Email]"}`,
        ],
      },
      {
        heading: "OBJECTIVE",
        paragraphs: [
          `Project: ${data.project_name}`,
          `The objective of this engagement is: ${data.objective}`,
        ],
      },
      {
        heading: "SCOPE OF WORK",
        paragraphs: [
          `The Service Provider shall perform the following work as described below:`,
          data.scope as string,
          `Timeline: ${data.timeline}`,
        ],
      },
      {
        heading: "DELIVERABLES",
        paragraphs: [
          `The Service Provider shall deliver the following items upon completion of the corresponding work:`,
          ...deliverables.map((d) => `• ${d.replace(/^[-•*]\s*/, "")}`),
        ],
      },
      {
        heading: "MILESTONES",
        paragraphs: [
          `The project shall progress through the following milestones:`,
          ...milestones.map((m, i) => `${i + 1}. ${m.replace(/^[-•*\d.)\s]+/, "")}`),
          `The Client shall review and provide feedback within 5 business days of each milestone delivery. Failure to respond within this period shall be deemed approval.`,
        ],
      },
      {
        heading: "PAYMENT TERMS",
        paragraphs: [
          `Total Project Fee: ${fmt(amount)}`,
          paymentDetails,
          `All invoices are due within 14 days of the invoice date. Late payments may be subject to a fee of 1.5% per month on the outstanding balance.`,
        ],
      },
    ];

    if (assumptions) {
      const assumptionItems = assumptions.split("\n").filter(Boolean);
      sections.push({
        heading: "ASSUMPTIONS",
        paragraphs: [
          `This SOW is based on the following assumptions. If any assumption proves incorrect, the scope, timeline, and cost may be adjusted accordingly:`,
          ...assumptionItems.map((a) => `• ${a.replace(/^[-•*]\s*/, "")}`),
        ],
      });
    }

    if (exclusions) {
      const exclusionItems = exclusions.split("\n").filter(Boolean);
      sections.push({
        heading: "EXCLUSIONS",
        paragraphs: [
          `The following items are explicitly excluded from this SOW. Any work outside the defined scope will require a separate agreement or change order:`,
          ...exclusionItems.map((e) => `• ${e.replace(/^[-•*]\s*/, "")}`),
        ],
      });
    }

    sections.push(
      {
        heading: "ACCEPTANCE CRITERIA",
        paragraphs: [
          `Each deliverable shall be considered accepted when the Client provides written approval or fails to provide feedback within 5 business days of delivery.`,
          `The Client shall evaluate deliverables against the requirements outlined in this SOW. If a deliverable does not meet the agreed-upon requirements, the Client shall provide specific, written feedback detailing the deficiencies.`,
          `The Service Provider shall have 10 business days to address any identified deficiencies and resubmit the deliverable for review.`,
        ],
      },
      {
        heading: "CHANGE MANAGEMENT",
        paragraphs: [
          `Any changes to the scope, deliverables, timeline, or budget defined in this SOW must be documented in a written change order signed by both parties.`,
          `The Service Provider shall assess the impact of any requested change on the project timeline and cost and provide the Client with a written estimate before work begins on the change.`,
          `Changes requested by the Client that fall outside the original scope may result in additional fees and an adjusted timeline.`,
        ],
      },
      {
        heading: "GENERAL PROVISIONS",
        paragraphs: [
          `This SOW constitutes the entire agreement between the parties regarding the project described herein and supersedes all prior discussions and agreements.`,
          `Any amendments must be made in writing and signed by both parties.`,
          `Either party may terminate this SOW with 14 days' written notice. Upon termination, the Client shall pay for all work completed up to the date of termination.`,
          `This SOW shall be governed by applicable law in the jurisdiction of the Service Provider.`,
        ],
      },
    );

    return sections;
  },
};

function getSOWPaymentText(schedule: string, amount: number): string {
  const fmt = (n: number) =>
    `$${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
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
