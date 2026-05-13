#!/bin/sh
# Force IPv4 DNS resolution for Supabase hostname

if [ -z "$DATABASE_URL" ]; then
  DATABASE_URL="$1"
fi

# Extract hostname from DATABASE_URL
HOSTNAME=$(echo "$DATABASE_URL" | sed -n 's/.*@\([^:/]*\).*/\1/p')

if [ -n "$HOSTNAME" ]; then
  # Resolve to IPv4 only
  IPV4=$(nslookup "$HOSTNAME" 8.8.8.8 2>/dev/null | grep "Address:" | grep -v ":" | tail -1 | awk '{print $2}')
  
  if [ -n "$IPV4" ] && [ "$IPV4" != "$HOSTNAME" ]; then
    # Replace hostname with IPv4 in connection strings
    export DATABASE_URL=$(echo "$DATABASE_URL" | sed "s/$HOSTNAME/$IPV4/g")
    export DATABASE_POOLER_URL=$(echo "${DATABASE_POOLER_URL:-}" | sed "s/$HOSTNAME/$IPV4/g")
  fi
fi

# Run the application
exec node app/index.js
