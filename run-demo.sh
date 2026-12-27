#!/usr/bin/env bash
set -euo pipefail

export ANDROID_HOME="/home/venus/Android/Sdk"
export ANDROID_SDK_ROOT="$ANDROID_HOME"
export ANDROID_AVD_HOME="/home/venus/.config/.android/avd"
export PATH="$ANDROID_HOME/emulator:$ANDROID_HOME/platform-tools:$HOME/.maestro/bin:$PATH"

AVD_NAME="${AVD_NAME:-demo_device}"
# FLOW="${1:-.maestro/demo-flow.yaml}"
# FLOW="${1:-.maestro/create-routine.yaml}"
# FLOW="${1:-.maestro/create-routine.yaml}"
FLOW="${1:-.maestro/view-routine.yaml}"

if adb devices | awk 'NR>1 && $2=="device" && $1 ~ /^emulator-/' | grep -q .; then
  echo "Emulator already running."
else
  echo "Starting emulator ($AVD_NAME)..."
  emulator -avd "$AVD_NAME" -no-snapshot-save > /tmp/emulator-demo.log 2>&1 &
  adb wait-for-device
  until [ "$(adb shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')" = "1" ]; do
    sleep 2
  done
  echo "Emulator ready."
fi

echo "Running Maestro flow: $FLOW"
exec maestro test "$FLOW"
