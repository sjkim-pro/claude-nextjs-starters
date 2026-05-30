#!/usr/bin/env bash
# Claude Code Hook → Telegram 알림 전송

# nvm 환경 로드 후 node 경로 탐색
export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
[[ -s "$NVM_DIR/nvm.sh" ]] && source "$NVM_DIR/nvm.sh" --no-use 2>/dev/null
NODE=$(command -v node 2>/dev/null || ls "$NVM_DIR"/versions/node/*/bin/node 2>/dev/null | tail -1)
[[ -z "$NODE" ]] && exit 0

# 스크립트 위치 기준으로 telegram.env 로드 (.claude/telegram.env)
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ENV_FILE="$SCRIPT_DIR/../telegram.env"
if [[ -f "$ENV_FILE" ]]; then
    # shellcheck source=/dev/null
    source "$ENV_FILE"
fi

BOT_TOKEN="${TELEGRAM_BOT_TOKEN:-}"
CHAT_ID="${TELEGRAM_CHAT_ID:-}"
EVENT_TYPE="${1:-unknown}"

# 토큰 미설정 시 조용히 종료
if [[ -z "$BOT_TOKEN" || -z "$CHAT_ID" ]]; then
    exit 0
fi

# stdin에서 훅 데이터(JSON) 읽기
HOOK_DATA=$(cat)

if [[ "$EVENT_TYPE" == "notification" ]]; then
    DETAIL=$(echo "$HOOK_DATA" | "$NODE" -e "
process.stdin.resume();
let s = '';
process.stdin.on('data', d => s += d);
process.stdin.on('end', () => {
    try {
        const data = JSON.parse(s);
        console.log(data.message || '승인이 필요합니다');
    } catch(e) { console.log('승인이 필요합니다'); }
});
" 2>/dev/null || echo "승인이 필요합니다")
    TEXT="🔔 Claude Code 권한 요청

${DETAIL}

터미널에서 승인 또는 거부하세요."

elif [[ "$EVENT_TYPE" == "stop" ]]; then
    PROJECT=$(echo "$HOOK_DATA" | "$NODE" -e "
process.stdin.resume();
let s = '';
process.stdin.on('data', d => s += d);
process.stdin.on('end', () => {
    try {
        const data = JSON.parse(s);
        const cwd = data.cwd || '';
        const parts = cwd.split('/').filter(Boolean);
        console.log(parts[parts.length - 1] || '');
    } catch(e) { console.log(''); }
});
" 2>/dev/null || echo "")
    TEXT="✅ Claude Code 작업 완료${PROJECT:+

📁 프로젝트: $PROJECT}"
else
    exit 0
fi

# Node.js로 Telegram 전송 (env로 인자 전달)
TG_BOT_TOKEN="$BOT_TOKEN" TG_CHAT_ID="$CHAT_ID" TG_TEXT="$TEXT" \
"$NODE" -e "
const https = require('https');
const qs    = require('querystring');

const data = qs.stringify({
    chat_id: process.env.TG_CHAT_ID,
    text:    process.env.TG_TEXT
});

const req = https.request({
    hostname: 'api.telegram.org',
    path:     '/bot' + process.env.TG_BOT_TOKEN + '/sendMessage',
    method:   'POST',
    headers: {
        'Content-Type':   'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(data)
    }
}, () => {});

req.on('error', () => {});
req.setTimeout(5000, () => req.destroy());
req.write(data);
req.end();
" 2>/dev/null &

exit 0
