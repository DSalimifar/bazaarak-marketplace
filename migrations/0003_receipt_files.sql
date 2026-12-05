-- Payment receipt images are stored in D1 (small, compressed by the browser),
-- so receipts work without any external storage secret.
CREATE TABLE IF NOT EXISTS receipt_files (
  order_id TEXT PRIMARY KEY,
  mime TEXT NOT NULL CHECK (mime IN ('image/jpeg','image/png','image/webp')),
  data_b64 TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(order_id) REFERENCES orders(id)
);
