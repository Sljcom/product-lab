import type { ContractTemplate } from "./index";

export const ndaTemplate: ContractTemplate = {
  type: "nda",
  name: "Non-Disclosure Agreement",
  description: "Protect confidential information",
  icon: "ShieldCheck",
  sections: [
    {
      id: "nda-type",
      title: "Agreement Type",
      fields: [
        {
          name: "nda_type",
          label: "NDA Type",
          type: "select",
          required: true,
          options: [
            { label: "Mutual (both parties)", value: "mutual" },
            { label: "One-Way (you disclose)", value: "one-way" },
          ],
          hint: "Mutual: both parties share confidential info. One-Way: only you share.",
        },
      ],
    },
    {
      id: "details",
      title: "Agreement Details",
      fields: [
        {
          name: "purpose",
          label: "Purpose of Disclosure",
          type: "textarea",
          placeholder: "e.g., Evaluating a potential business partnership for a mobile app development project",
          required: true,
          hint: "Describe why confidential information will be shared",
        },
        {
          name: "confidential_info",
          label: "What Constitutes Confidential Information?",
          type: "textarea",
          placeholder: "e.g., Business plans, financial data, customer lists, technical specifications, trade secrets",
          required: true,
          hint: "Describe the types of information that should be protected",
        },
      ],
    },
    {
      id: "terms",
      title: "Terms",
      fields: [
        {
          name: "duration_months",
          label: "Duration (months)",
          type: "number",
          placeholder: "24",
          required: true,
          defaultValue: 24,
          hint: "How long the NDA remains in effect",
        },
        {
          name: "jurisdiction",
          label: "Governing Jurisdiction",
          type: "text",
          placeholder: "e.g., State of California, USA",
          required: true,
          hint: "Which legal jurisdiction governs this agreement",
        },
      ],
    },
  ],
  generateContent(data, provider, client) {
    const isMutual = data.nda_type === "mutual";
    const duration = data.duration_months as number;
    const purpose = data.purpose as string;
    const confidentialInfo = data.confidential_info as string;
    const jurisdiction = data.jurisdiction as string;

    return [
      {
        heading: "PARTIES",
        paragraphs: [
          `This Non-Disclosure Agreement ("Agreement") is entered into as of the date of last signature below, by and between:`,
          `${provider.business} ("${isMutual ? "Party A" : "Disclosing Party"}"), with principal address at ${provider.address || "[Address]"}, email: ${provider.email}`,
          `${client.name}${client.company ? ` of ${client.company}` : ""} ("${isMutual ? "Party B" : "Receiving Party"}"), email: ${client.email || "[Email]"}`,
        ],
      },
      {
        heading: "PURPOSE",
        paragraphs: [
          `The parties wish to explore a potential business relationship ("Purpose") described as: ${purpose}`,
          `In connection with this Purpose, ${isMutual ? "each party" : "the Disclosing Party"} may disclose certain confidential and proprietary information to ${isMutual ? "the other party" : "the Receiving Party"}.`,
        ],
      },
      {
        heading: "DEFINITION OF CONFIDENTIAL INFORMATION",
        paragraphs: [
          `"Confidential Information" means any non-public information disclosed by ${isMutual ? "either party" : "the Disclosing Party"}, including but not limited to:`,
          confidentialInfo,
          `Confidential Information does not include information that: (a) is or becomes publicly available through no fault of the receiving party; (b) was known to the receiving party prior to disclosure; (c) is independently developed without use of Confidential Information; or (d) is rightfully obtained from a third party without restriction.`,
        ],
      },
      {
        heading: "OBLIGATIONS",
        paragraphs: [
          `${isMutual ? "Each party" : "The Receiving Party"} agrees to: (a) hold all Confidential Information in strict confidence; (b) not disclose Confidential Information to any third party without prior written consent; (c) use Confidential Information only for the Purpose described above; (d) take reasonable precautions to protect the confidentiality of the information, using at least the same degree of care used to protect its own confidential information.`,
          `${isMutual ? "Each party" : "The Receiving Party"} may disclose Confidential Information to its employees, contractors, or advisors who have a need to know and are bound by confidentiality obligations at least as restrictive as those in this Agreement.`,
        ],
      },
      {
        heading: "TERM AND TERMINATION",
        paragraphs: [
          `This Agreement shall remain in effect for a period of ${duration} months from the date of execution.`,
          `The obligations of confidentiality shall survive termination of this Agreement for a period of ${Math.min(duration, 36)} months.`,
          `Either party may terminate this Agreement with 30 days' written notice. Upon termination, ${isMutual ? "each party" : "the Receiving Party"} shall return or destroy all Confidential Information received.`,
        ],
      },
      {
        heading: "GOVERNING LAW",
        paragraphs: [
          `This Agreement shall be governed by and construed in accordance with the laws of ${jurisdiction}, without regard to its conflicts of law provisions.`,
          `Any disputes arising under this Agreement shall be resolved in the courts of ${jurisdiction}.`,
        ],
      },
      {
        heading: "GENERAL PROVISIONS",
        paragraphs: [
          `This Agreement constitutes the entire agreement between the parties regarding the subject matter hereof and supersedes all prior negotiations, representations, or agreements relating thereto.`,
          `No modification of this Agreement shall be effective unless in writing and signed by both parties.`,
          `If any provision of this Agreement is found to be unenforceable, the remaining provisions shall continue in full force and effect.`,
        ],
      },
    ];
  },
};
