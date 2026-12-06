#!/bin/zsh
set -euo pipefail
export ANDROID_HOME="${ANDROID_HOME:-$HOME/Library/Android/sdk}"
export PATH="$ANDROID_HOME/emulator:$ANDROID_HOME/platform-tools:$PATH"
unset HTTP_PROXY HTTPS_PROXY http_proxy https_proxy ALL_PROXY all_proxy
ulimit -n 65536 2>/dev/null || true

cd /Users/arslanmukhtar/Desktop/projects/personal/sherry-assignment
AVD="${1:-Medium_Phone_API_36}"
LOG="/tmp/solarclean-emulator.log"

echo "=== Disk space ==="
df -h /System/Volumes/Data | tail -1
AVAIL_MB=$(df -m /System/Volumes/Data | awk 'NR==2 {print $4}')
if [[ "${AVAIL_MB:-0}" -lt 4096 ]]; then
  echo ""
  echo "ERROR: Not enough free disk space to run the Android emulator."
  echo "Need ~4GB+ free. You currently have about ${AVAIL_MB}MB free."
  echo "Free space (Empty Trash, clear Downloads, Xcode/Android caches), then retry."
  exit 1
fi

echo "=== Devices ==="
adb devices -l

if ! adb devices | grep -qE 'emulator-[0-9]+\s+device'; then
  echo "Starting emulator $AVD..."
  : > "$LOG"
  emulator -avd "$AVD" -netdelay none -netspeed full >"$LOG" 2>&1 &
  EMU_PID=$!
  echo "Emulator pid=$EMU_PID (log: $LOG)"

  # Fail fast if emulator process dies (e.g. disk space FATAL)
  for i in {1..90}; do
    if ! kill -0 "$EMU_PID" 2>/dev/null; then
      echo ""
      echo "ERROR: Emulator exited before boot. Last log lines:"
      tail -30 "$LOG"
      exit 1
    fi
    if adb devices | grep -qE 'emulator-[0-9]+\s+device'; then
      break
    fi
    if (( i % 5 == 0 )); then
      echo "Waiting for emulator to appear in adb... (${i}s)"
    fi
    sleep 1
  done

  if ! adb devices | grep -qE 'emulator-[0-9]+\s+device'; then
    echo "ERROR: Timed out waiting for emulator device."
    tail -30 "$LOG"
    exit 1
  fi

  echo "Waiting for boot completed..."
  for i in {1..120}; do
    if ! kill -0 "$EMU_PID" 2>/dev/null; then
      echo "ERROR: Emulator died during boot."
      tail -30 "$LOG"
      exit 1
    fi
    BOOT="$(adb shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')"
    if [[ "$BOOT" == "1" ]]; then
      echo "Emulator ready."
      break
    fi
    sleep 2
  done
  if [[ "$(adb shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')" != "1" ]]; then
    echo "ERROR: Timed out waiting for boot_completed."
    exit 1
  fi
else
  echo "Emulator already connected."
fi

adb devices -l
adb reverse tcp:8081 tcp:8081 || true
echo "=== Starting Expo on Android ==="
npx expo start --android --port 8081
