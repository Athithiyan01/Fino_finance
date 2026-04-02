// Mock transaction data
const CATEGORIES = {
  expense: ['Food & Dining', 'Shopping', 'Transport', 'Entertainment', 'Health', 'Utilities', 'Rent', 'Education'],
  income:  ['Salary', 'Freelance', 'Investment', 'Bonus', 'Other Income']
};

const CAT_COLORS = {
  'Food & Dining':  { bg: 'rgba(255,107,138,0.15)', text: '#FF6B8A' },
  'Shopping':       { bg: 'rgba(167,139,250,0.15)', text: '#A78BFA' },
  'Transport':      { bg: 'rgba(79,170,255,0.15)',  text: '#4FAAFF' },
  'Entertainment':  { bg: 'rgba(255,179,71,0.15)',  text: '#FFB347' },
  'Health':         { bg: 'rgba(52,211,153,0.15)',  text: '#34D399' },
  'Utilities':      { bg: 'rgba(251,191,36,0.15)',  text: '#FBBF24' },
  'Rent':           { bg: 'rgba(249,115,22,0.15)',  text: '#F97316' },
  'Education':      { bg: 'rgba(99,102,241,0.15)',  text: '#6366F1' },
  'Salary':         { bg: 'rgba(198,241,53,0.15)',  text: '#C6F135' },
  'Freelance':      { bg: 'rgba(198,241,53,0.12)',  text: '#A8D420' },
  'Investment':     { bg: 'rgba(52,211,153,0.15)',  text: '#34D399' },
  'Bonus':          { bg: 'rgba(198,241,53,0.15)',  text: '#C6F135' },
  'Other Income':   { bg: 'rgba(198,241,53,0.1)',   text: '#8BB80E' },
};

const DONUT_COLORS = ['#FF6B8A','#A78BFA','#4FAAFF','#FFB347','#34D399','#FBBF24','#F97316','#6366F1'];

// Generate realistic transactions
let transactions = [
  // March 2025
  { id: 1,  desc: 'Monthly Salary',      amount: 85000, type: 'income',  cat: 'Salary',         date: '2025-03-01' },
  { id: 2,  desc: 'Apartment Rent',       amount: 18000, type: 'expense', cat: 'Rent',            date: '2025-03-02' },
  { id: 3,  desc: 'Grocery Store',        amount: 3200,  type: 'expense', cat: 'Food & Dining',   date: '2025-03-04' },
  { id: 4,  desc: 'Netflix Subscription', amount: 649,   type: 'expense', cat: 'Entertainment',   date: '2025-03-05' },
  { id: 5,  desc: 'Freelance Project',    amount: 15000, type: 'income',  cat: 'Freelance',       date: '2025-03-08' },
  { id: 6,  desc: 'Uber Rides',           amount: 1200,  type: 'expense', cat: 'Transport',       date: '2025-03-09' },
  { id: 7,  desc: 'Zomato Orders',        amount: 2400,  type: 'expense', cat: 'Food & Dining',   date: '2025-03-11' },
  { id: 8,  desc: 'Electricity Bill',     amount: 1800,  type: 'expense', cat: 'Utilities',       date: '2025-03-13' },
  { id: 9,  desc: 'Amazon Shopping',      amount: 4500,  type: 'expense', cat: 'Shopping',        date: '2025-03-15' },
  { id: 10, desc: 'Doctor Consultation',  amount: 800,   type: 'expense', cat: 'Health',          date: '2025-03-18' },
  { id: 11, desc: 'Online Course',        amount: 2999,  type: 'expense', cat: 'Education',       date: '2025-03-20' },
  { id: 12, desc: 'Dividend Income',      amount: 5200,  type: 'income',  cat: 'Investment',      date: '2025-03-22' },
  { id: 13, desc: 'Restaurant Dinner',    amount: 1800,  type: 'expense', cat: 'Food & Dining',   date: '2025-03-25' },
  { id: 14, desc: 'Mobile Recharge',      amount: 299,   type: 'expense', cat: 'Utilities',       date: '2025-03-27' },
  { id: 15, desc: 'Weekend Movie',        amount: 600,   type: 'expense', cat: 'Entertainment',   date: '2025-03-29' },

  // April 2025
  { id: 16, desc: 'Monthly Salary',       amount: 85000, type: 'income',  cat: 'Salary',         date: '2025-04-01' },
  { id: 17, desc: 'Apartment Rent',       amount: 18000, type: 'expense', cat: 'Rent',            date: '2025-04-02' },
  { id: 18, desc: 'Big Basket Grocery',   amount: 3800,  type: 'expense', cat: 'Food & Dining',   date: '2025-04-03' },
  { id: 19, desc: 'Petrol Fill',          amount: 2000,  type: 'expense', cat: 'Transport',       date: '2025-04-05' },
  { id: 20, desc: 'Performance Bonus',    amount: 20000, type: 'income',  cat: 'Bonus',           date: '2025-04-07' },
  { id: 21, desc: 'Gym Membership',       amount: 2500,  type: 'expense', cat: 'Health',          date: '2025-04-08' },
  { id: 22, desc: 'Myntra Shopping',      amount: 3200,  type: 'expense', cat: 'Shopping',        date: '2025-04-10' },
  { id: 23, desc: 'Internet Bill',        amount: 999,   type: 'expense', cat: 'Utilities',       date: '2025-04-12' },
  { id: 24, desc: 'Freelance Project',    amount: 12000, type: 'income',  cat: 'Freelance',       date: '2025-04-15' },
  { id: 25, desc: 'Pharmacy',             amount: 1200,  type: 'expense', cat: 'Health',          date: '2025-04-17' },
  { id: 26, desc: 'Spotify Premium',      amount: 119,   type: 'expense', cat: 'Entertainment',   date: '2025-04-19' },
  { id: 27, desc: 'Book Purchase',        amount: 890,   type: 'expense', cat: 'Education',       date: '2025-04-21' },
  { id: 28, desc: 'Dinner with Friends',  amount: 2200,  type: 'expense', cat: 'Food & Dining',   date: '2025-04-23' },
  { id: 29, desc: 'Stock Dividend',       amount: 3800,  type: 'income',  cat: 'Investment',      date: '2025-04-25' },
  { id: 30, desc: 'Ola Cab',             amount: 850,   type: 'expense', cat: 'Transport',       date: '2025-04-28' },

  // May 2025
  { id: 31, desc: 'Monthly Salary',       amount: 85000, type: 'income',  cat: 'Salary',         date: '2025-05-01' },
  { id: 32, desc: 'Apartment Rent',       amount: 18000, type: 'expense', cat: 'Rent',            date: '2025-05-02' },
  { id: 33, desc: 'Grocery Shopping',     amount: 4100,  type: 'expense', cat: 'Food & Dining',   date: '2025-05-04' },
  { id: 34, desc: 'Freelance Design',     amount: 18000, type: 'income',  cat: 'Freelance',       date: '2025-05-06' },
  { id: 35, desc: 'Electricity Bill',     amount: 2100,  type: 'expense', cat: 'Utilities',       date: '2025-05-08' },
  { id: 36, desc: 'Flipkart Sale',        amount: 5500,  type: 'expense', cat: 'Shopping',        date: '2025-05-10' },
  { id: 37, desc: 'Metro Card Recharge',  amount: 500,   type: 'expense', cat: 'Transport',       date: '2025-05-12' },
  { id: 38, desc: 'Movie Tickets',        amount: 1200,  type: 'expense', cat: 'Entertainment',   date: '2025-05-14' },
  { id: 39, desc: 'Dental Checkup',       amount: 1500,  type: 'expense', cat: 'Health',          date: '2025-05-16' },
  { id: 40, desc: 'Udemy Course',         amount: 499,   type: 'expense', cat: 'Education',       date: '2025-05-18' },
  { id: 41, desc: 'Mutual Fund Return',   amount: 4200,  type: 'income',  cat: 'Investment',      date: '2025-05-20' },
  { id: 42, desc: 'Cafe Visits',          amount: 900,   type: 'expense', cat: 'Food & Dining',   date: '2025-05-22' },
  { id: 43, desc: 'Gas Bill',             amount: 750,   type: 'expense', cat: 'Utilities',       date: '2025-05-25' },
  { id: 44, desc: 'Weekend Shopping',     amount: 2800,  type: 'expense', cat: 'Shopping',        date: '2025-05-27' },
  { id: 45, desc: 'Rapido Rides',         amount: 600,   type: 'expense', cat: 'Transport',       date: '2025-05-29' },

  // June 2025
  { id: 46, desc: 'Monthly Salary',       amount: 85000, type: 'income',  cat: 'Salary',         date: '2025-06-01' },
  { id: 47, desc: 'Apartment Rent',       amount: 18000, type: 'expense', cat: 'Rent',            date: '2025-06-02' },
  { id: 48, desc: 'Swiggy Orders',        amount: 3500,  type: 'expense', cat: 'Food & Dining',   date: '2025-06-04' },
  { id: 49, desc: 'AC Service',           amount: 2000,  type: 'expense', cat: 'Utilities',       date: '2025-06-06' },
  { id: 50, desc: 'Freelance Project',    amount: 22000, type: 'income',  cat: 'Freelance',       date: '2025-06-08' },
  { id: 51, desc: 'Medicines',            amount: 680,   type: 'expense', cat: 'Health',          date: '2025-06-10' },
  { id: 52, desc: 'AJIO Shopping',        amount: 4200,  type: 'expense', cat: 'Shopping',        date: '2025-06-12' },
  { id: 53, desc: 'Auto Rides',           amount: 700,   type: 'expense', cat: 'Transport',       date: '2025-06-14' },
  { id: 54, desc: 'Netflix + Prime',      amount: 1149,  type: 'expense', cat: 'Entertainment',   date: '2025-06-16' },
  { id: 55, desc: 'Investment Return',    amount: 6000,  type: 'income',  cat: 'Investment',      date: '2025-06-18' },
  { id: 56, desc: 'Restaurant',          amount: 2800,  type: 'expense', cat: 'Food & Dining',   date: '2025-06-20' },
  { id: 57, desc: 'Office Supplies',      amount: 1200,  type: 'expense', cat: 'Shopping',        date: '2025-06-22' },
  { id: 58, desc: 'Workshop Fee',         amount: 3500,  type: 'expense', cat: 'Education',       date: '2025-06-25' },
  { id: 59, desc: 'Water Bill',           amount: 400,   type: 'expense', cat: 'Utilities',       date: '2025-06-27' },
  { id: 60, desc: 'Petrol Fill',          amount: 2200,  type: 'expense', cat: 'Transport',       date: '2025-06-29' },

  // July 2025
  { id: 61, desc: 'Monthly Salary',       amount: 90000, type: 'income',  cat: 'Salary',         date: '2025-07-01' },
  { id: 62, desc: 'Apartment Rent',       amount: 18000, type: 'expense', cat: 'Rent',            date: '2025-07-02' },
  { id: 63, desc: 'Grocery Store',        amount: 3900,  type: 'expense', cat: 'Food & Dining',   date: '2025-07-04' },
  { id: 64, desc: 'Freelance Design',     amount: 16000, type: 'income',  cat: 'Freelance',       date: '2025-07-06' },
  { id: 65, desc: 'Electricity Bill',     amount: 2300,  type: 'expense', cat: 'Utilities',       date: '2025-07-08' },
  { id: 66, desc: 'Shopping Mall',        amount: 6800,  type: 'expense', cat: 'Shopping',        date: '2025-07-10' },
  { id: 67, desc: 'Cab to Airport',       amount: 1200,  type: 'expense', cat: 'Transport',       date: '2025-07-12' },
  { id: 68, desc: 'Concert Tickets',      amount: 3000,  type: 'expense', cat: 'Entertainment',   date: '2025-07-14' },
  { id: 69, desc: 'Health Insurance',     amount: 5000,  type: 'expense', cat: 'Health',          date: '2025-07-16' },
  { id: 70, desc: 'Stock Dividend',       amount: 4800,  type: 'income',  cat: 'Investment',      date: '2025-07-18' },
  { id: 71, desc: 'Dinner Out',           amount: 1900,  type: 'expense', cat: 'Food & Dining',   date: '2025-07-20' },
  { id: 72, desc: 'Tech Gadget',          amount: 8500,  type: 'expense', cat: 'Shopping',        date: '2025-07-22' },
  { id: 73, desc: 'Online Course',        amount: 3999,  type: 'expense', cat: 'Education',       date: '2025-07-24' },
  { id: 74, desc: 'Gas Bill',             amount: 650,   type: 'expense', cat: 'Utilities',       date: '2025-07-26' },
  { id: 75, desc: 'Metro Rides',          amount: 450,   type: 'expense', cat: 'Transport',       date: '2025-07-28' },

  // August 2025
  { id: 76, desc: 'Monthly Salary',       amount: 90000, type: 'income',  cat: 'Salary',         date: '2025-08-01' },
  { id: 77, desc: 'Apartment Rent',       amount: 18000, type: 'expense', cat: 'Rent',            date: '2025-08-02' },
  { id: 78, desc: 'Freelance Project',    amount: 25000, type: 'income',  cat: 'Freelance',       date: '2025-08-05' },
  { id: 79, desc: 'Grocery & Veggies',    amount: 4200,  type: 'expense', cat: 'Food & Dining',   date: '2025-08-07' },
  { id: 80, desc: 'Electricity Bill',     amount: 2500,  type: 'expense', cat: 'Utilities',       date: '2025-08-09' },
  { id: 81, desc: 'Amazon Purchase',      amount: 5200,  type: 'expense', cat: 'Shopping',        date: '2025-08-11' },
  { id: 82, desc: 'Uber Monthly',         amount: 1800,  type: 'expense', cat: 'Transport',       date: '2025-08-13' },
  { id: 83, desc: 'OTT Bundle',           amount: 1499,  type: 'expense', cat: 'Entertainment',   date: '2025-08-15' },
  { id: 84, desc: 'Investment Return',    amount: 5500,  type: 'income',  cat: 'Investment',      date: '2025-08-17' },
  { id: 85, desc: 'Pharmacy',             amount: 950,   type: 'expense', cat: 'Health',          date: '2025-08-19' },
  { id: 86, desc: 'Cafe & Snacks',        amount: 1100,  type: 'expense', cat: 'Food & Dining',   date: '2025-08-21' },
  { id: 87, desc: 'Online Workshop',      amount: 2200,  type: 'expense', cat: 'Education',       date: '2025-08-23' },
  { id: 88, desc: 'Water & Internet',     amount: 1200,  type: 'expense', cat: 'Utilities',       date: '2025-08-25' },
  { id: 89, desc: 'Weekend Trip Cab',     amount: 2400,  type: 'expense', cat: 'Transport',       date: '2025-08-27' },
  { id: 90, desc: 'Bonus Payment',        amount: 15000, type: 'income',  cat: 'Bonus',           date: '2025-08-29' },
];

let nextId = 91;
