// Hearthbook data: the raw inputs of one household's budget book.
// Only inputs live here — individual transactions, monthly budget limits, recurring bills and
// savings goals. Every total the site shows is computed from these rows by money.js, so a
// figure on a page can never disagree with the rows behind it.

export const HOUSEHOLD = {
  name: 'The Miller Household',
  members: '2 adults · 2 kids · 1 very patient dog',
  currency: 'USD',
};

export const CATEGORIES = [
  { id: 'housing',   name: 'Housing',        group: 'needs',   color: '#1d4d3b' },
  { id: 'groceries', name: 'Groceries',      group: 'needs',   color: '#2e7d52' },
  { id: 'utilities', name: 'Utilities',      group: 'needs',   color: '#4c9a6c' },
  { id: 'transport', name: 'Transport',      group: 'needs',   color: '#7fb069' },
  { id: 'childcare', name: 'Childcare',      group: 'needs',   color: '#a7c957' },
  { id: 'health',    name: 'Health',         group: 'needs',   color: '#588157' },
  { id: 'dining',    name: 'Dining out',     group: 'wants',   color: '#d97706' },
  { id: 'fun',       name: 'Fun & streaming', group: 'wants',  color: '#e09f3e' },
  { id: 'shopping',  name: 'Shopping',       group: 'wants',   color: '#bc6c25' },
  { id: 'savings',   name: 'Savings',        group: 'savings', color: '#38618c' },
];

export const MONTHS = [
  { id: '2026-10', label: 'October 2026' },
  { id: '2026-11', label: 'November 2026' },
];

// Monthly spending limits the household set for itself, per category and month.
export const BUDGETS = {
  '2026-10': { housing: 1850, groceries: 800, utilities: 260, transport: 330, childcare: 640, health: 180, dining: 230, fun: 150, shopping: 200, savings: 550 },
  '2026-11': { housing: 1850, groceries: 820, utilities: 265, transport: 340, childcare: 640, health: 180, dining: 240, fun: 160, shopping: 210, savings: 600 },
};

// Money in. amount is what actually landed in the account.
export const INCOME = [
  { month: '2026-11', date: '2026-11-01', label: 'Salary — Alex', amount: 4120.00 },
  { month: '2026-11', date: '2026-11-01', label: 'Salary — Sam', amount: 1730.00 },
  { month: '2026-11', date: '2026-11-12', label: 'Freelance design invoice #214', amount: 640.00 },
  { month: '2026-10', date: '2026-10-01', label: 'Salary — Alex', amount: 4120.00 },
  { month: '2026-10', date: '2026-10-01', label: 'Salary — Sam', amount: 1730.00 },
  { month: '2026-10', date: '2026-10-19', label: 'Freelance design invoice #207', amount: 410.00 },
];

// Money out, one row per purchase or payment. amount is positive; the category says what it was.
export const TRANSACTIONS = [
  // November 2026
  { month: '2026-11', date: '2026-11-01', label: 'Rent — Maple St apartment', category: 'housing', amount: 1850.00 },
  { month: '2026-11', date: '2026-11-01', label: 'After-school care (November)', category: 'childcare', amount: 585.00 },
  { month: '2026-11', date: '2026-11-01', label: 'Transfer — emergency fund', category: 'savings', amount: 400.00 },
  { month: '2026-11', date: '2026-11-02', label: 'Market Basket — weekly shop', category: 'groceries', amount: 132.47 },
  { month: '2026-11', date: '2026-11-03', label: 'Fuel — Shell on 5th', category: 'transport', amount: 52.10 },
  { month: '2026-11', date: '2026-11-04', label: 'Electric bill', category: 'utilities', amount: 118.36 },
  { month: '2026-11', date: '2026-11-04', label: 'Water & sewer', category: 'utilities', amount: 46.80 },
  { month: '2026-11', date: '2026-11-06', label: 'Warehouse club run — bulk staples', category: 'groceries', amount: 214.83 },
  { month: '2026-11', date: '2026-11-07', label: 'Pharmacy — prescriptions', category: 'health', amount: 36.42 },
  { month: '2026-11', date: '2026-11-08', label: 'Pizza night — family Friday', category: 'dining', amount: 42.60 },
  { month: '2026-11', date: '2026-11-09', label: 'Farmers market — veg & eggs', category: 'groceries', amount: 48.20 },
  { month: '2026-11', date: '2026-11-09', label: 'Cinema — two tickets + popcorn', category: 'fun', amount: 34.00 },
  { month: '2026-11', date: '2026-11-10', label: 'Internet — fiber 300', category: 'utilities', amount: 59.99 },
  { month: '2026-11', date: '2026-11-11', label: 'Transit passes ×2', category: 'transport', amount: 98.00 },
  { month: '2026-11', date: '2026-11-12', label: "Kids' winter boots", category: 'shopping', amount: 89.95 },
  { month: '2026-11', date: '2026-11-13', label: 'Market Basket — weekly shop', category: 'groceries', amount: 156.34 },
  { month: '2026-11', date: '2026-11-14', label: 'Babysitter — Saturday evening', category: 'childcare', amount: 45.00 },
  { month: '2026-11', date: '2026-11-15', label: 'Fuel — highway trip', category: 'transport', amount: 48.76 },
  { month: '2026-11', date: '2026-11-15', label: 'Transfer — holiday fund', category: 'savings', amount: 200.00 },
  { month: '2026-11', date: '2026-11-15', label: 'Sushi lunch — Sam & Alex', category: 'dining', amount: 58.30 },
  { month: '2026-11', date: '2026-11-16', label: 'Corner store — milk & bread', category: 'groceries', amount: 23.65 },
  { month: '2026-11', date: '2026-11-16', label: 'Streaming bundle', category: 'fun', amount: 15.99 },
  { month: '2026-11', date: '2026-11-18', label: 'Gas heating', category: 'utilities', amount: 32.44 },
  { month: '2026-11', date: '2026-11-19', label: 'Dentist — copay', category: 'health', amount: 75.00 },
  { month: '2026-11', date: '2026-11-20', label: 'Warehouse club run — freezer fill', category: 'groceries', amount: 189.42 },
  { month: '2026-11', date: '2026-11-20', label: 'Household supplies — detergent, bulbs', category: 'shopping', amount: 41.28 },
  { month: '2026-11', date: '2026-11-21', label: 'Car insurance — monthly', category: 'transport', amount: 121.50 },
  { month: '2026-11', date: '2026-11-22', label: 'Bakery & coffee — Sunday', category: 'dining', amount: 18.75 },
  { month: '2026-11', date: '2026-11-23', label: 'Board game — family night pick', category: 'fun', amount: 27.50 },
  { month: '2026-11', date: '2026-11-24', label: 'Market Basket — weekly shop', category: 'groceries', amount: 96.18 },
  // October 2026
  { month: '2026-10', date: '2026-10-01', label: 'Rent — Maple St apartment', category: 'housing', amount: 1850.00 },
  { month: '2026-10', date: '2026-10-01', label: 'After-school care (October)', category: 'childcare', amount: 585.00 },
  { month: '2026-10', date: '2026-10-01', label: 'Transfer — emergency fund', category: 'savings', amount: 350.00 },
  { month: '2026-10', date: '2026-10-03', label: 'Market Basket — weekly shop', category: 'groceries', amount: 141.22 },
  { month: '2026-10', date: '2026-10-05', label: 'Electric bill', category: 'utilities', amount: 104.18 },
  { month: '2026-10', date: '2026-10-08', label: 'Warehouse club run', category: 'groceries', amount: 198.55 },
  { month: '2026-10', date: '2026-10-10', label: 'Internet — fiber 300', category: 'utilities', amount: 59.99 },
  { month: '2026-10', date: '2026-10-12', label: 'Fuel + car wash', category: 'transport', amount: 61.40 },
  { month: '2026-10', date: '2026-10-15', label: 'Transfer — holiday fund', category: 'savings', amount: 200.00 },
  { month: '2026-10', date: '2026-10-17', label: 'Market Basket — weekly shop', category: 'groceries', amount: 148.90 },
  { month: '2026-10', date: '2026-10-21', label: 'Car insurance — monthly', category: 'transport', amount: 121.50 },
  { month: '2026-10', date: '2026-10-24', label: 'Pumpkin patch & hayride', category: 'fun', amount: 46.00 },
  { month: '2026-10', date: '2026-10-26', label: 'Dinner out — anniversary', category: 'dining', amount: 86.40 },
  { month: '2026-10', date: '2026-10-28', label: 'Market Basket — weekly shop', category: 'groceries', amount: 122.37 },
  { month: '2026-10', date: '2026-10-30', label: 'Halloween costumes ×2', category: 'shopping', amount: 54.98 },
];

// Recurring bills. dueDay is the day of the month; amount is the usual charge.
export const BILLS = [
  { name: 'Rent — Maple St apartment', category: 'housing', amount: 1850.00, dueDay: 1, autopay: true },
  { name: 'After-school care', category: 'childcare', amount: 585.00, dueDay: 1, autopay: true },
  { name: 'Electric bill', category: 'utilities', amount: 118.36, dueDay: 4, autopay: true },
  { name: 'Water & sewer', category: 'utilities', amount: 46.80, dueDay: 4, autopay: false },
  { name: 'Gym — family plan', category: 'health', amount: 39.00, dueDay: 5, autopay: true },
  { name: 'Internet — fiber 300', category: 'utilities', amount: 59.99, dueDay: 10, autopay: true },
  { name: 'Streaming bundle', category: 'fun', amount: 15.99, dueDay: 16, autopay: true },
  { name: 'Car insurance', category: 'transport', amount: 121.50, dueDay: 21, autopay: true },
  { name: 'Phone plan — two lines', category: 'utilities', amount: 84.00, dueDay: 27, autopay: true },
];

// Savings goals. saved and monthly are inputs; progress and the finish month are computed.
export const GOALS = [
  { name: 'Emergency fund', note: 'Six months of essentials, kept in a separate account', target: 12000, saved: 8450, monthly: 400 },
  { name: 'Holiday trip — coast week', note: 'Train, cottage and far too much seafood', target: 2400, saved: 1350, monthly: 200 },
  { name: "Kids' bikes", note: 'Two bikes, two helmets, one bell each', target: 320, saved: 140, monthly: 60 },
  { name: 'New sofa', note: 'The old one lost a leg in October. It has been replaced.', target: 900, saved: 900, monthly: 0 },
];

// The month the book is "at" — goal finish months are counted from here.
export const BOOK_MONTH = { year: 2026, month: 11 };
