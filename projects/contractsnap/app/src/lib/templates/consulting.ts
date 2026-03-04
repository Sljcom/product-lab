import type { ContractTemplate } from "./index";

export const consultingTemplate: ContractTemplate = {
  type: "consulting",
  name: "Consulting Agreement",
  description: "Formalize a consulting or advisory engagement",
  icon: "Briefcase",
  sections: [
    {
      id: "engagement",
      title: "Engagement Details",
      fields: [
        {
          name: "engagement_type",
          label: "Engagement Type",
          type: "select",
          required: true,
          options: [
            { label: "Retainer (ongoing)", value: "retainer" },
            { label: "Project-based", value: "project" },
          ],
          hint: "Retainer: ongoing advisory relationship. Project: defined scope with an end date.",
        },
        {
          name: "scope",
          label: "Scope of Services",
          type: "textarea",
          placeholder: "Describe the consulting services to be provided...",
          required: true,
          hint: "Detail the advisory or consulting work to be performed",
        },
        {
          name: "deliverables",
          label: "Deliverables",
          type: "textarea",
          placeholder: "List each deliverable on a new line:\n- Strategic assessment report\n- Implementation roadmap\n- Monthly status reports",
          required: true,
          hint: "Tangible outputs the client will receive",
        },
      ],
    },
    {
      id: "compensation",
      title: "Compensation",
      fields: [
        {
          name: "rate_type",
          label: "Rate Type",
          type: "select",
          required: true,
          options: [
            { label: "Hourly rate", value: "hourly" },
            { label: "Fixed project fee", value: "fixed" },
            { label: "Monthly retainer", value: "monthly" },
          ],
          hint: "How the consultant will be compensated",
        },
        {
          name: "rate_amount",
          label: "Rate Amount",
          type: "currency",
          placeholder: "150",
          required: true,
          hint: "The rate per hour, fixed fee, or monthly retainer amount",
        },
        {
          name: "estimated_hours",
          label: "Estimated Hours",
          type: "number",
          placeholder: "40",
          required: false,
          hint: "Estimated total hours for the engagement (optional)",
        },
        {
          name: "total_amount",
          label: "Total Engagement Amount",
          type: "currency",
          placeholder: "6000",
          required: true,
          hint: "Total estimated or capped amount for this engagement",
        },
        {
          name: "payment_terms",
          label: "Payment Terms",
          type: "select",
          required: true,
          options: [
            { label: "Net 15 (due within 15 days)", value: "net-15" },
            { label: "Net 30 (due within 30 days)", value: "net-30" },
            { label: "Upon completion", value: "upon-completion" },
            { label: "Monthly", value: "monthly" },
          ],
          hint: "When invoices are due",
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
          required: false,
          hint: "Leave blank for ongoing retainer engagements",
        },
      ],
    },
  ],
  generateContent(data, provider, client) {
    const rateType = data.rate_type as string;
    const rateAmount = data.rate_amount as number;
    const totalAmount = data.total_amount as number;
    const estimatedHours = data.estimated_hours as number | undefined;
    const paymentTerms = data.payment_terms as string;
    const engagementType = data.engagement_type as string;
    const deliverables = (data.deliverables as string).split("\n").filter(Boolean);

    const fmt = (n: number) =>
      `$${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;

    const rateDescription = getRateDescription(rateType, rateAmount);
    const paymentDescription = getPaymentTermsText(paymentTerms);
    const engagementLabel = engagementType === "retainer" ? "retainer" : "project-based";
    const endDateText = data.end_date
      ? `This engagement shall commence on ${data.start_date} and continue through ${data.end_date}, unless terminated earlier in accordance with this Agreement.`
      : `This engagement shall commence on ${data.start_date} and continue on a month-to-month basis until terminated by either party in accordance with this Agreement.`;

    return [
      {
        heading: "PARTIES",
        paragraphs: [
          `This Consulting Agreement ("Agreement") is entered into as of the date of last signature below, by and between:`,
          `${provider.business} ("Consultant"), with principal address at ${provider.address || "[Address]"}, email: ${provider.email}`,
          `${client.name}${client.company ? ` of ${client.company}` : ""} ("Client"), email: ${client.email || "[Email]"}`,
        ],
      },
      {
        heading: "ENGAGEMENT",
        paragraphs: [
          `The Client hereby engages the Consultant to provide professional consulting services on a ${engagementLabel} basis, as described in this Agreement.`,
          endDateText,
        ],
      },
      {
        heading: "SCOPE OF SERVICES",
        paragraphs: [
          `The Consultant shall provide the following services:`,
          data.scope as string,
          `The Consultant shall perform the services in a professional and workmanlike manner consistent with industry standards.`,
        ],
      },
      {
        heading: "DELIVERABLES",
        paragraphs: [
          `The Consultant shall provide the following deliverables:`,
          ...deliverables.map((d) => `• ${d.replace(/^[-•*]\s*/, "")}`),
          `All deliverables shall be provided in a format mutually agreed upon by both parties.`,
        ],
      },
      {
        heading: "COMPENSATION",
        paragraphs: [
          rateDescription,
          ...(estimatedHours
            ? [`Estimated Hours: ${estimatedHours} hours.`]
            : []),
          `Total engagement amount not to exceed ${fmt(totalAmount)} without prior written approval from the Client.`,
          paymentDescription,
          `The Consultant shall submit itemized invoices detailing the services performed and hours worked (if applicable). Late payments may be subject to a fee of 1.5% per month on the outstanding balance.`,
        ],
      },
      {
        heading: "EXPENSES",
        paragraphs: [
          `The Client shall reimburse the Consultant for reasonable, pre-approved out-of-pocket expenses incurred in connection with the performance of services under this Agreement.`,
          `All expenses exceeding $100 must be approved by the Client in writing prior to being incurred. The Consultant shall provide receipts or documentation for all reimbursable expenses.`,
          `Reimbursement shall be included with the next scheduled payment following submission of expense documentation.`,
        ],
      },
      {
        heading: "INDEPENDENT CONTRACTOR STATUS",
        paragraphs: [
          `The Consultant is an independent contractor and not an employee, partner, or agent of the Client. Nothing in this Agreement shall be construed to create an employment, partnership, or agency relationship.`,
          `The Consultant shall be solely responsible for all taxes, insurance, and benefits related to the Consultant's business and personnel. The Client shall not withhold taxes or provide benefits on behalf of the Consultant.`,
          `The Consultant retains the right to perform services for other clients during the term of this Agreement, provided such work does not conflict with the Consultant's obligations hereunder.`,
        ],
      },
      {
        heading: "INTELLECTUAL PROPERTY",
        paragraphs: [
          `All work product, deliverables, and materials created by the Consultant specifically for the Client under this Agreement ("Work Product") shall be the exclusive property of the Client upon receipt of full payment.`,
          `The Consultant retains ownership of any pre-existing tools, methodologies, frameworks, or intellectual property used in the performance of services. The Client is granted a non-exclusive, perpetual license to use such pre-existing materials as incorporated into the deliverables.`,
          `The Consultant may reference the general nature of the engagement in marketing materials and portfolio, unless the Client provides written notice to the contrary.`,
        ],
      },
      {
        heading: "CONFIDENTIALITY",
        paragraphs: [
          `Both parties agree to hold in confidence all proprietary and confidential information disclosed during the course of this engagement. Confidential information includes, but is not limited to, business strategies, financial data, client lists, technical information, and trade secrets.`,
          `This obligation of confidentiality shall survive the termination of this Agreement for a period of 24 months.`,
          `Confidential information does not include information that is publicly available, independently developed, or rightfully received from a third party without restriction.`,
        ],
      },
      {
        heading: "TERMINATION",
        paragraphs: [
          `Either party may terminate this Agreement with 14 days' written notice to the other party.`,
          `Upon termination, the Client shall pay the Consultant for all services performed and expenses incurred up to the effective date of termination.`,
          `The Consultant shall deliver all completed and in-progress work product to the Client upon termination.`,
          `The confidentiality and intellectual property provisions of this Agreement shall survive termination.`,
        ],
      },
      {
        heading: "GENERAL PROVISIONS",
        paragraphs: [
          `This Agreement constitutes the entire agreement between the parties regarding the subject matter hereof and supersedes all prior negotiations, representations, or agreements.`,
          `Any amendments to this Agreement must be made in writing and signed by both parties.`,
          `The Consultant's total liability under this Agreement shall not exceed the total fees paid or payable under this Agreement.`,
          `This Agreement shall be governed by applicable law in the jurisdiction of the Consultant.`,
        ],
      },
    ];
  },
};

function getRateDescription(rateType: string, rateAmount: number): string {
  const fmt = (n: number) =>
    `$${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
  switch (rateType) {
    case "hourly":
      return `Compensation: ${fmt(rateAmount)} per hour.`;
    case "fixed":
      return `Compensation: A fixed project fee of ${fmt(rateAmount)}.`;
    case "monthly":
      return `Compensation: ${fmt(rateAmount)} per month (retainer).`;
    default:
      return `Compensation: ${fmt(rateAmount)} as agreed between parties.`;
  }
}

function getPaymentTermsText(terms: string): string {
  switch (terms) {
    case "net-15":
      return `Payment Terms: All invoices are due within 15 days of the invoice date.`;
    case "net-30":
      return `Payment Terms: All invoices are due within 30 days of the invoice date.`;
    case "upon-completion":
      return `Payment Terms: Full payment is due upon completion of the engagement.`;
    case "monthly":
      return `Payment Terms: Invoices shall be submitted monthly and are due within 15 days of the invoice date.`;
    default:
      return `Payment Terms: As agreed between the parties.`;
  }
}
