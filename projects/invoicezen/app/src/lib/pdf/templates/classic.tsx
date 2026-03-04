import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import type { InvoiceWithItems, Profile, Address } from "@/types/database";

const styles = StyleSheet.create({
  page: {
    padding: 48,
    fontFamily: "Helvetica",
    fontSize: 10,
    color: "#111827",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 32,
  },
  businessName: {
    fontSize: 16,
    fontFamily: "Helvetica-Bold",
    color: "#111827",
  },
  businessDetail: {
    fontSize: 9,
    color: "#6B7280",
    marginTop: 2,
  },
  invoiceTitle: {
    fontSize: 24,
    fontFamily: "Helvetica-Bold",
    color: "#4338CA",
    textAlign: "right",
  },
  invoiceNumber: {
    fontSize: 10,
    color: "#6B7280",
    textAlign: "right",
    marginTop: 4,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
    marginVertical: 16,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  sectionLabel: {
    fontSize: 8,
    color: "#9CA3AF",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 4,
  },
  clientName: {
    fontSize: 12,
    fontFamily: "Helvetica-Bold",
    color: "#111827",
  },
  clientDetail: {
    fontSize: 9,
    color: "#6B7280",
    marginTop: 2,
  },
  dateLabel: {
    fontSize: 9,
    color: "#9CA3AF",
  },
  dateValue: {
    fontSize: 10,
    fontFamily: "Helvetica-Bold",
    color: "#111827",
    marginTop: 1,
  },
  tableHeader: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
    paddingBottom: 6,
    marginBottom: 4,
  },
  tableHeaderCell: {
    fontSize: 8,
    color: "#6B7280",
    fontFamily: "Helvetica-Bold",
    textTransform: "uppercase",
  },
  tableRow: {
    flexDirection: "row",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  descCol: { flex: 5 },
  qtyCol: { flex: 1, textAlign: "right" },
  rateCol: { flex: 2, textAlign: "right" },
  amountCol: { flex: 2, textAlign: "right" },
  totalsContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 16,
  },
  totalsBlock: {
    width: 200,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4,
  },
  totalLabel: {
    fontSize: 10,
    color: "#6B7280",
  },
  totalValue: {
    fontSize: 10,
    fontFamily: "Helvetica-Bold",
    textAlign: "right",
  },
  grandTotalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    paddingTop: 8,
    marginTop: 4,
  },
  grandTotalLabel: {
    fontSize: 14,
    fontFamily: "Helvetica-Bold",
    color: "#111827",
  },
  grandTotalValue: {
    fontSize: 14,
    fontFamily: "Helvetica-Bold",
    color: "#111827",
    textAlign: "right",
  },
  notesSection: {
    marginTop: 32,
  },
  notesTitle: {
    fontSize: 8,
    color: "#9CA3AF",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 4,
  },
  notesText: {
    fontSize: 9,
    color: "#6B7280",
    lineHeight: 1.5,
  },
  footer: {
    position: "absolute",
    bottom: 32,
    left: 48,
    right: 48,
    textAlign: "center",
    fontSize: 8,
    color: "#D1D5DB",
  },
});

function formatMoney(amount: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}

function formatPdfDate(date: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(date));
}

interface ClassicTemplateProps {
  invoice: InvoiceWithItems;
  profile: Profile;
  showBranding?: boolean;
}

export function ClassicTemplate({ invoice, profile, showBranding = true }: ClassicTemplateProps) {
  const businessAddr = profile.business_address as Address | null;
  const clientAddr = invoice.client?.address as Address | null;
  const sortedItems = [...invoice.line_items].sort((a, b) => a.sort_order - b.sort_order);

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.businessName}>{profile.business_name}</Text>
            {profile.business_email && (
              <Text style={styles.businessDetail}>{profile.business_email}</Text>
            )}
            {profile.business_phone && (
              <Text style={styles.businessDetail}>{profile.business_phone}</Text>
            )}
            {businessAddr && (
              <Text style={styles.businessDetail}>
                {[businessAddr.street, businessAddr.city, businessAddr.state, businessAddr.zip]
                  .filter(Boolean).join(", ")}
              </Text>
            )}
          </View>
          <View>
            <Text style={styles.invoiceTitle}>INVOICE</Text>
            <Text style={styles.invoiceNumber}>{invoice.invoice_number}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Client + Dates */}
        <View style={styles.row}>
          <View>
            <Text style={styles.sectionLabel}>Bill To</Text>
            <Text style={styles.clientName}>{invoice.client?.name}</Text>
            {invoice.client?.email && (
              <Text style={styles.clientDetail}>{invoice.client.email}</Text>
            )}
            {clientAddr && (
              <Text style={styles.clientDetail}>
                {[clientAddr.street, clientAddr.city, clientAddr.state, clientAddr.zip]
                  .filter(Boolean).join(", ")}
              </Text>
            )}
          </View>
          <View style={{ alignItems: "flex-end" }}>
            <Text style={styles.dateLabel}>Issue Date</Text>
            <Text style={styles.dateValue}>{formatPdfDate(invoice.issue_date)}</Text>
            <Text style={[styles.dateLabel, { marginTop: 8 }]}>Due Date</Text>
            <Text style={styles.dateValue}>{formatPdfDate(invoice.due_date)}</Text>
            {invoice.payment_terms && (
              <>
                <Text style={[styles.dateLabel, { marginTop: 8 }]}>Terms</Text>
                <Text style={styles.dateValue}>{invoice.payment_terms}</Text>
              </>
            )}
          </View>
        </View>

        <View style={styles.divider} />

        {/* Line Items Table */}
        <View style={styles.tableHeader}>
          <Text style={[styles.tableHeaderCell, styles.descCol]}>Description</Text>
          <Text style={[styles.tableHeaderCell, styles.qtyCol]}>Qty</Text>
          <Text style={[styles.tableHeaderCell, styles.rateCol]}>Rate</Text>
          <Text style={[styles.tableHeaderCell, styles.amountCol]}>Amount</Text>
        </View>

        {sortedItems.map((item) => (
          <View key={item.id} style={styles.tableRow}>
            <Text style={styles.descCol}>{item.description}</Text>
            <Text style={styles.qtyCol}>{item.quantity}</Text>
            <Text style={styles.rateCol}>{formatMoney(item.rate, invoice.currency)}</Text>
            <Text style={[styles.amountCol, { fontFamily: "Helvetica-Bold" }]}>
              {formatMoney(item.amount, invoice.currency)}
            </Text>
          </View>
        ))}

        {/* Totals */}
        <View style={styles.totalsContainer}>
          <View style={styles.totalsBlock}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Subtotal</Text>
              <Text style={styles.totalValue}>
                {formatMoney(invoice.subtotal, invoice.currency)}
              </Text>
            </View>
            {invoice.tax_rate > 0 && (
              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Tax ({invoice.tax_rate}%)</Text>
                <Text style={styles.totalValue}>
                  {formatMoney(invoice.tax_amount, invoice.currency)}
                </Text>
              </View>
            )}
            <View style={styles.grandTotalRow}>
              <Text style={styles.grandTotalLabel}>Total</Text>
              <Text style={styles.grandTotalValue}>
                {formatMoney(invoice.total, invoice.currency)}
              </Text>
            </View>
          </View>
        </View>

        {/* Notes */}
        {invoice.notes && (
          <View style={styles.notesSection}>
            <Text style={styles.notesTitle}>Notes</Text>
            <Text style={styles.notesText}>{invoice.notes}</Text>
          </View>
        )}

        {/* Footer */}
        {showBranding && (
          <Text style={styles.footer}>Created with InvoiceZen</Text>
        )}
      </Page>
    </Document>
  );
}
