#!/usr/bin/env bash
# Checks (and installs where safe) the local toolchain needed to run this
# project's iOS build. Android SDK is intentionally never touched — this repo
# is demoed via Expo Go / iOS Simulator, not a local Android build.
set -uo pipefail
cd "$(dirname "$0")/.."

MIN_NODE_MAJOR=20
fail=0

green()  { printf '\033[32m✓ %s\033[0m\n' "$1"; }
warn()   { printf '\033[33m! %s\033[0m\n' "$1"; }
bad()    { printf '\033[31m✗ %s\033[0m\n' "$1"; fail=1; }

echo "Checking toolchain for Swifty Companion (iOS + web)..."
echo

# Homebrew — can't self-install (needs an interactive sudo prompt), just detect.
if command -v brew >/dev/null 2>&1; then
  green "Homebrew ($(brew --version | head -1))"
else
  bad "Homebrew not found."
  echo '    Install manually: /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"'
fi

# Node
if command -v node >/dev/null 2>&1; then
  node_version=$(node -v | sed 's/^v//')
  node_major=${node_version%%.*}
  if [ "$node_major" -ge "$MIN_NODE_MAJOR" ]; then
    green "Node v$node_version"
  else
    warn "Node v$node_version found, but Expo SDK 57 wants >= v$MIN_NODE_MAJOR. Try: nvm install --lts"
  fi
else
  bad "Node not found."
  echo '    Recommended: install nvm, then `nvm install --lts`'
  echo '    curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash'
fi

# Xcode: full app vs bare command line tools
if xcode-select -p >/dev/null 2>&1; then
  xcode_path=$(xcode-select -p)
  if [ -d "/Applications/Xcode.app" ]; then
    if [[ "$xcode_path" == /Applications/Xcode.app* ]]; then
      green "xcode-select -> Xcode.app"
    else
      bad "xcode-select points at '$xcode_path' (Command Line Tools only); Xcode.app is installed but not selected."
      echo "    Fix: sudo xcode-select --switch /Applications/Xcode.app/Contents/Developer"
    fi
  else
    bad "Xcode.app not found in /Applications — install it from the App Store (needed for the iOS Simulator)."
  fi
else
  bad "Xcode command line tools not found."
  echo "    Run: xcode-select --install"
fi

# CocoaPods — safe to auto-install via brew if missing
if command -v pod >/dev/null 2>&1; then
  green "CocoaPods ($(pod --version))"
elif command -v brew >/dev/null 2>&1; then
  warn "CocoaPods not found, installing via Homebrew..."
  if brew install cocoapods; then
    green "CocoaPods installed ($(pod --version))"
  else
    bad "CocoaPods install failed — try manually: brew install cocoapods"
  fi
else
  bad "CocoaPods not found and Homebrew is unavailable to install it."
fi

# Watchman — recommended for Metro, safe to auto-install via brew if missing
if command -v watchman >/dev/null 2>&1; then
  green "Watchman ($(watchman --version))"
elif command -v brew >/dev/null 2>&1; then
  warn "Watchman not found, installing via Homebrew..."
  if brew install watchman; then
    green "Watchman installed"
  else
    warn "Watchman install failed (non-blocking) — try manually: brew install watchman"
  fi
else
  warn "Watchman not found and Homebrew is unavailable (non-blocking, but recommended)."
fi

# .env
if [ -f .env ]; then
  if grep -q "EXPO_PUBLIC_INTRA_UID" .env && grep -q "EXPO_PUBLIC_INTRA_SECRET" .env; then
    green ".env present with required keys"
  else
    bad ".env exists but is missing EXPO_PUBLIC_INTRA_UID / EXPO_PUBLIC_INTRA_SECRET"
  fi
else
  bad ".env not found — create it with EXPO_PUBLIC_INTRA_UID / EXPO_PUBLIC_INTRA_SECRET"
fi

echo
if [ "$fail" -eq 0 ]; then
  green "All set. Try: npx expo run:ios"
else
  warn "Fix the items marked above, then re-run this script."
fi
