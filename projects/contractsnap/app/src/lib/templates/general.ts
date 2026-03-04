import type { ContractTemplate } from "./index";

export const generalTemplate: ContractTemplate = {
  type: "general",
  name: "General Service Contract",
  description: "A flexible contract for any type of service",
  icon: "FileSignature",
  sections: [
    {
      id: "service",
      title: "Service Details",
      fields: [
        {
          name: "description",
          label: "Description of Services",
          type: "textarea",
          placeholder: "Describe the services to be provided in detail...",
          required: true,
          hint: "A clear description of the work or services being contracted",
        },
        {
          name: "deliverables",
          label: "Deliverables",
          type: "textarea",
          placeholder: "List each deliverable on a new line:\n- Item one\n- Item two\n- Item three",
          required: true,
          hint: "Specific outputs or results the client will receive",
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
          hint: "Leave blank if the end date is to be determined",
        },
      ],
    },
    {
      id: "payment",
      title: "Payment Terms",
      fields: [
        {
          name: "total_amount",
          label: "Total Amount",
          type: "currency",
          placeholder: "3000",
          required: true,
        },
        {
          name: "payment_terms",
          label: "Payment Terms",
          type: "select",
          required: true,
          options: [
            { label: "100% upfront", value: "upfront" },
            { label: "50% upfront, 50% on completion", value: "50-50" },
            { label: "100% on completion", value: "on-completion" },
            { label: "Net 30 (due within 30 days of invoice)", value: "net-30" },
          ],
          hint: "When payment is due",
        },
      ],
    },
    {
      id: "additional",
      title: "Additional Terms",
      fields: [
        {
          name: "additional_terms",
          label: "Additional Terms or Conditions",
          type: "textarea",
          placeholder: "Any additional terms, conditions, or special provisions...",
          required: false,
          hint: "Optional custom terms to include in the contract",
        },
      ],
    },
  ],
  generateContent(data, provider, client) {
    const totalAmount = data.total_amount as number;
    const paymentTerms = data.payment_terms as string;
    const deliverables = (data.deliverables as string).split("\n").filter(Boolean);
    const additionalTerms = data.additional_terms as string | undefined;

    const fmt = (n: number) =>
      `$${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;

    const paymentText = getGeneralPaymentText(paymentTerms, totalAmount);

    const endDateText = data.end_date
      ? `This Agreement shall commence on ${data.start_date} and remain in effect through ${data.end_date}, unless terminated earlier in accordance with this Agreement.`
      : `This Agreement shall commence on ${data.start_date} and remain in effect until all services have been completed and accepted, unless terminated earlier in accordance with this Agreement.`;

    const sections = [
      {
        heading: "PARTIES",
        paragraphs: [
          `This General Service Contract ("Agreement") is entered into as of the date of last signature below, by and between:`,
          `${provider.business} ("Service Provider"), with principal address at ${provider.address || "[Address]"}, email: ${provider.email}`,
          `${client.name}${client.company ? ` of ${client.company}` : ""} ("Client"), email: ${client.email || "[Email]"}`,
        ],
      },
      {
        heading: "DESCRIPTION OF SERVICES",
        paragraphs: [
          `The Service Provider agrees to perform the following services for the Client:`,
          data.description as string,
          `The Service Provider shall perform the services in a professional manner and in accordance with applicable industry standards.`,
        ],
      },
      {
        heading: "DELIVERABLES",
        paragraphs: [
          `The Service Provider shall deliver the following:`,
          ...deliverables.map((d) => `• ${d.replace(/^[-•*]\s*/, "")}`),
          `All deliverables shall be subject to the Client's reasonable approval. The Client shall provide feedback within 10 business days of delivery.`,
        ],
      },
      {
        heading: "PAYMENT TERMS",
        paragraphs: [
          `Total Fee: ${fmt(totalAmount)}`,
          paymentText,
          `Late payments may be subject to a fee of 1.5% per month on the outstanding balance. All fees are exclusive of applicable taxes.`,
        ],
      },
      {
        heading: "TERM AND DURATION",
        paragraphs: [
          endDateText,
          `Either party may terminate this Agreement with 14 days' written notice. Upon termination, the Client shall pay for all services satisfactorily completed up to the date of termination.`,
          `If the Client terminates the Agreement before completion for reasons other than the Service Provider's breach, the Client shall pay a cancellation fee equal to 25% of the remaining contract value or the cost of work in progress, whichever is greater.`,
        ],
      },
      {
        heading: "WARRANTIES",
        paragraphs: [
          `The Service Provider warrants that the services will be performed in a professional and workmanlike manner consistent with generally accepted industry standards.`,
          `The Service Provider warrants that the deliverables will substantially conform to the descriptions and specifications set forth in this Agreement.`,
          `If any deliverable fails to meet the warranty above, the Service Provider shall, at no additional cost, re-perform the services or correct the deliverable within a reasonable timeframe upon written notice from the Client.`,
          `Except as expressly stated in this Agreement, the Service Provider makes no other warranties, express or implied, including but not limited to implied warranties of merchantability or fitness for a particular purpose.`,
        ],
      },
      {
        heading: "LIMITATION OF LIABILITY",
        paragraphs: [
          `The Service Provider's total aggregate liability under this Agreement shall not exceed the total fees paid or payable by the Client under this Agreement.`,
          `In no event shall either party be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or business opportunities, arising out of or in connection with this Agreement.`,
          `This limitation of liability applies regardless of the theory of liability, whether in contract, tort (including negligence), strict liability, or otherwise.`,
        ],
      },
    ];

    if (additionalTerms) {
      sections.push({
        heading: "ADDITIONAL TERMS",
        paragraphs: [
          `The following additional terms and conditions apply to this Agreement:`,
          additionalTerms,
        ],
      });
    }

    sections.push({
      heading: "GENERAL PROVISIONS",
      paragraphs: [
        `This Agreement constitutes the entire agreement between the parties with respect to the subject matter hereof and supersedes all prior negotiations, discussions, and agreements.`,
        `Any amendments or modifications to this Agreement must be made in writing and signed by both parties.`,
        `If any provision of this Agreement is held to be invalid or unenforceable, the remaining provisions shall continue in full force and effect.`,
        `Neither party may assign this Agreement without the prior written consent of the other party.`,
        `This Agreement shall be governed by and construed in accordance with applicable law in the jurisdiction of the Service Provider.`,
      ],
    });

    return sections;
  },
};

function getGeneralPaymentText(terms: string, amount: number): string {
  const fmt = (n: number) =>
    `$${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
  switch (terms) {
    case "upfront":
      return `Payment: ${fmt(amount)} due in full upon signing of this Agreement.`;
    case "50-50":
      return `Payment Schedule:\n• ${fmt(amount * 0.5)} due upon signing (50%)\n• ${fmt(amount * 0.5)} due upon completion of services (50%)`;
    case "on-completion":
      return `Payment: ${fmt(amount)} due in full upon completion and acceptance of all deliverables.`;
    case "net-30":
      return `Payment: ${fmt(amount)} due within 30 days of invoice date. The Service Provider shall submit an invoice upon completion of services.`;
    default:
      return `Payment: ${fmt(amount)} as agreed between parties.`;
  }
}
