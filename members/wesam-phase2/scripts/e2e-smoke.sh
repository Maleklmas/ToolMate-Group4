#!/usr/bin/env bash
# End-to-end smoke test of F1-F6 against the running Compose stack (real MongoDB).
# Usage: scripts/e2e-smoke.sh   (needs ADMIN_TOKEN in .env)
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
# shellcheck disable=SC1091
source .env
B="${API_URL:-http://localhost:3000}"
j() { python -c "import json,sys; print(json.load(sys.stdin)$1)"; }
call() { # method path token body
  curl -sS -X "$1" "$B$2" -H 'Content-Type: application/json' ${3:+-H "Authorization: Bearer $3"} ${4:+-d "$4"} \
    -w '\n'
}
step() { echo; echo "## $*"; }
stamp=$(date +%s)

step "F1 register owner and borrower, admin verifies both"
owner=$(call POST /api/users/register "" "{\"name\":\"Owner $stamp\",\"houseNumber\":\"H-17\"}")
borrower=$(call POST /api/users/register "" "{\"name\":\"Borrower $stamp\",\"houseNumber\":\"H-3\"}")
OT=$(echo "$owner" | j "['token']"); OI=$(echo "$owner" | j "['id']")
BT=$(echo "$borrower" | j "['token']"); BI=$(echo "$borrower" | j "['id']")
call POST "/api/users/$OI/verify" "$ADMIN_TOKEN" | j "['status']"
call POST "/api/users/$BI/verify" "$ADMIN_TOKEN" | j "['status']"

step "F2 invalid listing -> 400 with failing fields (TC-10)"
call POST /api/tools "$OT" '{"deposit":-1}'
step "F2 valid listing -> 201"
tool=$(call POST /api/tools "$OT" '{"name":"Tile cutter","category":"Hand tools","deposit":30}')
echo "$tool"; TI=$(echo "$tool" | j "['id']")

step "F3 public search hides the house number (TC-06)"
call GET "/api/tools?q=tile%20cutter"

step "F4 book 2 days, owner approves"
bk=$(call POST /api/bookings "$BT" "{\"toolId\":\"$TI\",\"startDate\":\"2027-09-01\",\"endDate\":\"2027-09-03\"}")
KI=$(echo "$bk" | j "['id']"); echo "$bk"
call POST "/api/bookings/$KI/approve" "$OT" | j "['status']"
PIN=$(call GET "/api/bookings/$KI" "$BT" | j "['pin']")

step "F5 handover with the PIN"
call POST "/api/bookings/$KI/handover" "$OT" "{\"pin\":\"$PIN\"}" | j "['status']"

step "F6 damaged return without note -> 400 (TC-11)"
call POST "/api/bookings/$KI/return" "$BT" '{"condition":"Damaged","rating":2}'
step "F6 good return -> Completed, tool Available (TC-11)"
call POST "/api/bookings/$KI/return" "$BT" '{"condition":"Good","rating":5}'
call GET "/api/tools/$TI"
