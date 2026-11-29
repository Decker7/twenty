#!/usr/bin/env bash
# End-to-end smoke test for the clinic app against a running instance.
# Usage: TWENTY_URL=http://apple.localhost:3000 TWENTY_API_KEY=... bash scripts/smoke.sh
set -uo pipefail

BASE="${TWENTY_URL:-http://apple.localhost:3000}"
KEY="${TWENTY_API_KEY:-$(node -e "const c=require(process.env.HOME+'/.twenty/config.json');const m=JSON.stringify(c).match(/eyJ[A-Za-z0-9._-]+/);console.log(m?m[0]:'')")}"
AUTH="Authorization: Bearer ${KEY}"
FAILURES=0

say() { printf '%s\n' "$*"; }
pass() { say "PASS  $*"; }
fail() { say "FAIL  $*"; FAILURES=$((FAILURES + 1)); }

json() { node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const j=JSON.parse(s);const out=(()=>{$1})();console.log(out===undefined?'':(typeof out==='string'?out:JSON.stringify(out)))})"; }

post() {
  if [ $# -ge 2 ]; then
    curl -s -X POST "$BASE$1" -H "$AUTH" -H 'Content-Type: application/json' -d "$2"
  else
    curl -s -X POST "$BASE$1" -H "$AUTH" -H 'Content-Type: application/json' -d '{}'
  fi
}
patch() { curl -s -X PATCH "$BASE$1" -H "$AUTH" -H 'Content-Type: application/json' -d "$2"; }
get() { curl -s "$BASE$1" -H "$AUTH"; }

say "Clinic smoke test against ${BASE}"

BRANCH_ID=$(get "/rest/branches?limit=50" | json "return j.data.branches.find(b=>b.code==='BGS')?.id")
[ -n "$BRANCH_ID" ] && pass "branch BGS exists" || { fail "branch BGS missing — run /s/seed-demo"; exit 1; }

PRACTITIONER_ID=$(get "/rest/practitioners?limit=10" | json "return j.data.practitioners[0]?.id")
[ -n "$PRACTITIONER_ID" ] && pass "practitioner exists" || { fail "no practitioner — run /s/seed-demo"; exit 1; }

STAMP=$(date -u +%s)
NATIONAL_ID="SMOKE-${STAMP}"
PHONE="6019${STAMP: -7}"

RAW_PATIENT=$(post "/rest/people" "{\"name\":{\"firstName\":\"Smoke\",\"lastName\":\"Test\"},\"nationalId\":\"${NATIONAL_ID}\",\"phones\":{\"primaryPhoneNumber\":\"${PHONE}\",\"primaryPhoneCountryCode\":\"MY\",\"primaryPhoneCallingCode\":\"+60\"},\"whatsappNumber\":{\"primaryPhoneNumber\":\"${PHONE}\",\"primaryPhoneCountryCode\":\"MY\",\"primaryPhoneCallingCode\":\"+60\"},\"consentWhatsapp\":true,\"lifecycleStage\":\"ENQUIRY\",\"enquirySource\":\"WEBSITE\"}")
PATIENT_ID=$(echo "$RAW_PATIENT" | json "return j.data.createPerson.id")
[ -n "$PATIENT_ID" ] && pass "patient created (${NATIONAL_ID})" || { fail "patient create: $(echo "$RAW_PATIENT" | head -c 300)"; exit 1; }

DUP=$(post "/rest/people" "{\"name\":{\"firstName\":\"Smoke\",\"lastName\":\"Duplicate\"},\"nationalId\":\"${NATIONAL_ID}\"}")
echo "$DUP" | grep -q 'duplicate entry' && pass "duplicate national ID refused" || fail "duplicate national ID was accepted"

STARTS=$(date -u -v+2H +%Y-%m-%dT%H:%M:%SZ)
RAW_APPOINTMENT=$(post "/rest/appointments" "{\"label\":\"Smoke appointment\",\"patientId\":\"${PATIENT_ID}\",\"branchId\":\"${BRANCH_ID}\",\"practitionerId\":\"${PRACTITIONER_ID}\",\"startsAt\":\"${STARTS}\"}")
APPOINTMENT_ID=$(echo "$RAW_APPOINTMENT" | json "return j.data.createAppointment.id")
[ -n "$APPOINTMENT_ID" ] && pass "appointment booked" || { fail "appointment booking: $(echo "$RAW_APPOINTMENT" | head -c 300)"; exit 1; }

SENDS=$(post "/s/send-reminders" "{}")
echo "$SENDS" | grep -q '"sent":[1-9]' && pass "reminder scan sent a reminder" || fail "reminder scan sent nothing"

sleep 5
LOGS=$(get "/rest/messageLogs?limit=50" | json "return j.data.messageLogs.filter(l=>l.patientId==='${PATIENT_ID}').length")
[ "${LOGS:-0}" -ge 1 ] && pass "message log written" || fail "no message log"

patch "/rest/appointments/${APPOINTMENT_ID}" '{"status":"ATTENDED"}' > /dev/null
sleep 6
VISITS=$(get "/rest/visits?limit=50" | json "return j.data.visits.filter(v=>v.patientId==='${PATIENT_ID}').length")
[ "$VISITS" = "1" ] && pass "attending created exactly one visit" || fail "expected 1 visit, got ${VISITS}"

START2=$(date -u -v+5H +%Y-%m-%dT%H:%M:%SZ)
APPOINTMENT2=$(post "/rest/appointments" "{\"label\":\"Smoke no-show\",\"patientId\":\"${PATIENT_ID}\",\"branchId\":\"${BRANCH_ID}\",\"practitionerId\":\"${PRACTITIONER_ID}\",\"startsAt\":\"${START2}\"}" | json "return j.data.createAppointment.id")
patch "/rest/appointments/${APPOINTMENT2}" '{"status":"NO_SHOW"}' > /dev/null
sleep 6
NO_SHOWS=$(get "/rest/people/${PATIENT_ID}" | json "return j.data.person.noShowCount")
[ "${NO_SHOWS:-0}" -ge 1 ] && pass "no-show counted" || fail "no-show not counted"

LAYOUTS=$(curl -s -X POST "$BASE/metadata" -H "$AUTH" -H 'Content-Type: application/json' -d '{"query":"{ getPageLayouts { name type } }"}')
echo "$LAYOUTS" | grep -q 'Clinic overview' && pass "clinic overview page exists" || fail "clinic overview page missing"

say ""
if [ "$FAILURES" -eq 0 ]; then
  say "All smoke checks passed."
  exit 0
fi

say "${FAILURES} smoke check(s) failed."
exit 1
