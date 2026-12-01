import rows from "@/data/pegasus-43.json";

export type StockStatus = "in_stock" | "low_stock" | "sold_out";

export type Size = {
  sku: string;
  eu: string;
  us: string;
  order: number;
  status: StockStatus;
};

// Name, colorway, price and launch date are the same on every row,
// so they are read once and shown once.
const first = rows[0];

export const product = {
  name: first.product_name,
  styleCode: first.style_code,
  colorway: first.colorway,
  price: first.price,
  launchDate: first.launch_date,
};

export const sizes: Size[] = rows
  .map((r) => ({
    sku: r.sku,
    eu: r.size_eu,
    us: r.size_label,
    order: r.display_order,
    status: r.stock_status as StockStatus,
  }))
  .sort((a, b) => a.order - b.order);

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: value % 1 === 0 ? 0 : 2,
  }).format(value);
