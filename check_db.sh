#!/bin/bash

echo "=== Checking PostgreSQL ==="
sudo systemctl status postgresql

echo "=== Checking database connection ==="
PGPASSWORD=africa123 psql -h localhost -U purchase_user -d purchase_db -c "SELECT 1 as connection_test;"

echo "=== Checking schema and tables ==="
PGPASSWORD=africa123 psql -h localhost -U purchase_user -d purchase_db -c "
\dt purchase.*
"

echo "=== Checking table structure ==="
PGPASSWORD=africa123 psql -h localhost -U purchase_user -d purchase_db -c "
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_schema = 'purchase' AND table_name = 'customer'
ORDER BY ordinal_position;
"
