#!/usr/bin/env bash
# Configures the local SonarQube Community Build exactly as designed in SQA plan
# v1.1 sections 10.2 and 10.3 (configuration item CI-09). Idempotent: safe to
# re-run on a fresh SonarQube volume or an existing one.
#
# Needs in .env: SONAR_HOST_URL, SONAR_ADMIN_PASSWORD. Writes SONAR_TOKEN to .env.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
# shellcheck disable=SC1091
source .env
S="${SONAR_HOST_URL:-http://localhost:9000}"
AUTH="admin:${SONAR_ADMIN_PASSWORD:?set SONAR_ADMIN_PASSWORD in .env}"
PROJECT="toolmate"
PROFILE="ToolMate JS"
GATE="ToolMate Gate"

api() { # api <METHOD> <path> [curl args...]
  local method="$1" path="$2"; shift 2
  curl -sS -f -u "$AUTH" -X "$method" "$S$path" "$@"
}
quiet() { "$@" >/dev/null 2>&1 || true; }
json() { python -c "import json,sys; d=json.load(sys.stdin); print($1)"; }

echo "1. Admin password (default admin/admin is changed once)"
quiet curl -sS -f -u admin:admin -X POST "$S/api/users/change_password" \
  --data-urlencode login=admin --data-urlencode previousPassword=admin \
  --data-urlencode "password=$SONAR_ADMIN_PASSWORD"
api GET /api/authentication/validate | json "'credentials valid' if d['valid'] else 'INVALID'"

echo "2. Project $PROJECT"
quiet api POST /api/projects/create -d "project=$PROJECT" -d "name=ToolMate" -d "mainBranch=main"

echo "3. Quality profile '$PROFILE' (copy of the built-in default: 'Sonar way core' in 26.x)"
sonar_way=$(api GET "/api/qualityprofiles/search?language=js" \
  | json "[p['key'] for p in d['profiles'] if p['isBuiltIn'] and p['name'].startswith('Sonar way') and p['isDefault']][0]")
quiet api POST /api/qualityprofiles/copy -d "fromKey=$sonar_way" --data-urlencode "toName=$PROFILE"
profile=$(api GET "/api/qualityprofiles/search?language=js" \
  | json "[p['key'] for p in d['profiles'] if p['name']=='$PROFILE'][0]")
activate() { # rule key, params
  api POST /api/qualityprofiles/activate_rule -d "key=$profile" -d "rule=javascript:$1" \
    ${2:+--data-urlencode "params=$2"} >/dev/null
  echo "   activated javascript:$1 ${2:-}"
}
activate S1541 "maximumFunctionComplexityThreshold=10"
activate S138 "max=60"
activate S1067 "max=3"
api POST /api/qualityprofiles/deactivate_rule -d "key=$profile" -d "rule=javascript:S1135" >/dev/null
echo "   deactivated javascript:S1135 (TODO tags: work is tracked as issues)"
api POST /api/qualityprofiles/add_project -d "language=js" --data-urlencode "qualityProfile=$PROFILE" \
  -d "project=$PROJECT" >/dev/null

echo "4. Quality gate '$GATE' (new code)"
quiet api POST /api/qualitygates/create --data-urlencode "name=$GATE"
existing=$(api GET "/api/qualitygates/show?name=$(python -c "import urllib.parse;print(urllib.parse.quote('$GATE'))")" \
  | json "' '.join(str(c['id']) for c in d.get('conditions',[]))")
for id in $existing; do api POST /api/qualitygates/delete_condition -d "id=$id" >/dev/null; done
condition() { # metric op error  (ratings: 1 = A)
  api POST /api/qualitygates/create_condition --data-urlencode "gateName=$GATE" \
    -d "metric=$1" -d "op=$2" -d "error=$3" >/dev/null
  echo "   $1 $2 $3"
}
condition new_software_quality_reliability_rating GT 1      # Reliability A  (QO-01, QO-05)
condition new_software_quality_security_rating GT 1         # Security A     (QO-02, QR-02)
condition new_security_hotspots_reviewed LT 100             # Hotspots 100 % (QR-02, QR-03)
condition new_software_quality_maintainability_rating GT 1  # Maintainability A (QO-05)
condition new_coverage LT 80                                # Coverage >= 80 % (QO-05, QR-04)
condition new_duplicated_lines_density GT 3                 # Duplication <= 3 % (QO-05)
api POST /api/qualitygates/select --data-urlencode "gateName=$GATE" -d "projectKey=$PROJECT" >/dev/null

echo "5. New-code definition: previous version"
api POST /api/new_code_periods/set -d "project=$PROJECT" -d "type=PREVIOUS_VERSION" >/dev/null

echo "6. Analysis token (stored only in the git-ignored .env)"
if [ -z "${SONAR_TOKEN:-}" ]; then
  quiet api POST /api/user_tokens/revoke -d "name=toolmate-analysis"
  token=$(api POST /api/user_tokens/generate -d "name=toolmate-analysis" -d "type=PROJECT_ANALYSIS_TOKEN" \
    -d "projectKey=$PROJECT" | json "d['token']")
  sed -i "s/^SONAR_TOKEN=.*/SONAR_TOKEN=$token/" .env
  echo "   new token written to .env"
else
  echo "   existing token kept"
fi

echo "7. Export the configuration to sonarqube/ (documents CI-09)"
mkdir -p sonarqube
api GET "/api/qualityprofiles/backup?language=js&qualityProfile=$(python -c "import urllib.parse;print(urllib.parse.quote('$PROFILE'))")" \
  > sonarqube/toolmate-js-profile.xml
api GET "/api/qualitygates/show?name=$(python -c "import urllib.parse;print(urllib.parse.quote('$GATE'))")" \
  | python -m json.tool > sonarqube/toolmate-gate.json
api GET "/api/new_code_periods/show?project=$PROJECT" | python -m json.tool > sonarqube/new-code-definition.json
echo "SonarQube configured."
