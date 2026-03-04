# Features: CashPulse

## MoSCoW Feature Prioritization

### Must Have (MVP Core)

1. **Quick Transaction Entry**
   - Amount input with numpad-style interface (optimized for speed)
   - Category picker (grid of icons + labels)
   - Optional description field for notes
   - Date defaults to today, adjustable
   - "Add another" flow for batch entry
   - Total entry time target: under 10 seconds per transaction

2. **Budget Categories**
   - Pre-built starter categories: Food, Transport, Housing, Entertainment, Shopping, Health, Bills, Savings, Income
   - Custom category creation with icon picker and color
   - Category spending limits (monthly budget per category)
   - Free tier: 3 categories, Pro: unlimited

3. **Visual Budget Thermometers**
   - Animated progress bar per category showing spent vs. budget
   - Color shifts: green (0-60%) → yellow (60-85%) → red (85-100%) → pulsing red (over budget)
   - Shows remaining amount and days left in the period
   - Overview dashboard showing all category thermometers at a glance

4. **Spending Dashboard**
   - Monthly spending pie/donut chart by category
   - Income vs. expenses bar chart
   - Top spending categories ranking
   - Total spent this month with comparison to previous month
   - Daily spending timeline (bar chart)

5. **Transaction History**
   - Scrollable list of all transactions with category, amount, date, description
   - Filter by category, date range, amount range
   - Search by description text
   - Edit and delete transactions
   - Free tier: 30-day history, Pro: unlimited

6. **Local-First Storage**
   - All data stored in IndexedDB (browser's built-in database)
   - Works offline (PWA)
   - No server needed for core functionality
   - Data never leaves the device unless user opts into sync

7. **Data Export**
   - Export all transactions as CSV
   - Export all data (transactions + categories + budgets) as JSON
   - Available in both free and Pro tiers (GDPR compliance)

8. **Responsive PWA**
   - Progressive Web App: installable on phone home screen
   - Works offline with service worker
   - Desktop: full dashboard layout
   - Mobile: bottom navigation, swipeable views
   - Touch-optimized for phone entry

9. **Dark Mode**
   - System preference detection + manual toggle
   - Full dark theme for all screens

10. **Cookie Consent & Privacy**
    - GDPR-compliant consent banner
    - Privacy policy page
    - Data deletion (clear all local data)
    - No tracking without consent

### Should Have (Post-Launch v1.1)

11. **Smart Categorization**
    - Auto-suggest category based on description keywords (e.g., "Starbucks" → Food & Drink)
    - Learn from user's past categorizations
    - Runs entirely on-device (no AI API needed — simple keyword matching)

12. **Recurring Transactions**
    - Set up repeating expenses (rent, subscriptions, salary)
    - Auto-populate on schedule
    - Edit/pause/delete recurring items

13. **Spending Trend Sparklines**
    - Mini line charts showing spending per category over past 6 months
    - Month-over-month change indicators (+12%, -8%)
    - Helps identify upward/downward spending trends

14. **CSV Import**
    - Import transactions from bank CSV exports
    - Column mapping wizard (date, amount, description)
    - Duplicate detection

15. **Spending Insights**
    - "You spent 23% more on dining this month vs. last month"
    - Unusual spending detection (e.g., a $500 transaction in a category that usually has $50 transactions)
    - Weekly spending summary notification (PWA notification)

16. **Custom Date Ranges**
    - Budget periods: weekly, bi-weekly, monthly, custom dates
    - Useful for freelancers with irregular income cycles

### Could Have (Future v2.0)

17. **Sankey Flow Diagram**
    - Visual diagram showing money flowing from Income → Categories → Subcategories
    - Interactive: hover to see amounts, click to drill into category

18. **Encrypted Cloud Sync (Pro)**
    - Optional sync via Supabase with end-to-end encryption
    - Multi-device access (phone + laptop)
    - Data encrypted before leaving device

19. **Family/Household Sharing (Pro Family)**
    - Shared budget view for household members
    - Each member adds their own transactions
    - Combined spending dashboard

20. **Savings Goals**
    - Set savings targets with visual progress tracking
    - "Japan trip: $450 / $2,000 saved"
    - Connect to a savings category

21. **Annual Reports**
    - Year-end spending summary with category breakdown
    - Year-over-year comparison
    - Exportable as PDF

### Won't Have (Yet)
- Bank account linking / Plaid integration (core privacy philosophy)
- Investment tracking
- Bill negotiation / subscription management
- Credit score monitoring
- Tax filing integration
- Real-time currency conversion
- Receipt scanning / OCR
