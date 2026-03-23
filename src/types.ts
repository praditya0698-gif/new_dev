export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  sector: string;
  sparkline: number[];
}

export const MOCK_STOCKS: Stock[] = [
  {
    symbol: "RELIANCE",
    name: "Reliance Industries",
    price: 2942.50,
    change: 45.20,
    changePercent: 1.56,
    sector: "ENERGY",
    sparkline: [40, 45, 42, 48, 46, 52, 50]
  },
  {
    symbol: "TCS",
    name: "Tata Consultancy Services",
    price: 4120.15,
    change: -12.40,
    changePercent: -0.30,
    sector: "TECHNOLOGY",
    sparkline: [60, 58, 55, 57, 54, 52, 50]
  },
  {
    symbol: "HDFC BANK",
    name: "HDFC Bank Ltd",
    price: 1452.80,
    change: 8.90,
    changePercent: 0.62,
    sector: "FINANCE",
    sparkline: [30, 32, 31, 35, 34, 38, 40]
  },
  {
    symbol: "INFY",
    name: "Infosys Limited",
    price: 1680.45,
    change: 22.15,
    changePercent: 1.34,
    sector: "TECHNOLOGY",
    sparkline: [45, 48, 46, 50, 52, 55, 58]
  },
  {
    symbol: "ICICI BANK",
    name: "ICICI Bank Ltd",
    price: 1085.30,
    change: -5.20,
    changePercent: -0.48,
    sector: "FINANCE",
    sparkline: [50, 48, 49, 47, 45, 46, 44]
  },
  {
    symbol: "BHARTIARTL",
    name: "Bharti Airtel Ltd",
    price: 1215.60,
    change: 15.40,
    changePercent: 1.28,
    sector: "TELECOM",
    sparkline: [20, 22, 25, 24, 28, 30, 32]
  }
];
