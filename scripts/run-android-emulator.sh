#!/bin/zsh
set -euo pipefail
export ANDROID_HOME="${ANDROID_HOME:-$HOME/Library/Android/sdk}"
export PATH="$ANDROID_HOME/emulator:$ANDROID_HOME/platform-tools:$PATH"
cd /Users/arslanmukhtar/Desktop/projects/personal/sherry-assignment

AVD="${1:-Medium_Phone_API_36}"
echo "Starting AVD: $AVD"
# If already booted, skip launch
if ! adb devices | grep -qE 'emulator-[0-9]+\s+device'; then
  emulator -avd "$AVD" -netdelay none -netspeed full >/tmp/solarclean-emulator.log 2>&1 &
fi
echo "Waiting for device..."
adb wait-for-device
until [[ "$(adb shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')" == "1" ]]; do
  sleep 2
done
echo "Emulator ready."
adb devices -l
echo "Starting Expo on Android..."
npx expo start --android
