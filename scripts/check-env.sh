#!/usr/bin/env bash
# Checks (and installs where safe) the local toolchain needed to run this
# project. Covers macOS (iOS Simulator + web) and Linux/Ubuntu/Fedora (web +
# Expo Go on a physical phone over LAN/tunnel). Android SDK is intentionally
# never touched on any OS — demos use Expo Go on a real device, not a local
# Android build/emulator.
set -uo pipefail
cd "$(dirname "$0")/.."

MIN_NODE_MAJOR=20
fail=0

green()  { printf '\033[32m✓ %s\033[0m\n' "$1"; }
warn()   { printf '\033[33m! %s\033[0m\n' "$1"; }
bad()    { printf '\033[31m✗ %s\033[0m\n' "$1"; fail=1; }

OS="$(uname -s)"
echo "Checking toolchain for Swifty Companion on $OS..."
echo

# Node (all platforms)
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
  echo '    Recommended: install nvm, then `nvm install --lts` (same on macOS/Ubuntu/Fedora)'
  echo '    curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash'
fi

# git
if command -v git >/dev/null 2>&1; then
  green "git ($(git --version | awk '{print $3}'))"
else
  bad "git not found."
fi

if [ "$OS" = "Darwin" ]; then
  echo
  echo "-- macOS-specific (iOS Simulator) --"

  if command -v brew >/dev/null 2>&1; then
    green "Homebrew ($(brew --version | head -1))"
  else
    bad "Homebrew not found."
    echo '    Install manually: /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"'
  fi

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

elif [ "$OS" = "Linux" ]; then
  echo
  echo "-- Linux (Ubuntu/Fedora): web + Expo Go on a physical phone --"
  echo "   No iOS Simulator, no CocoaPods, no Android SDK/emulator on this path —"
  echo "   the phone runs Expo Go and connects to this machine's dev server."

  if command -v apt-get >/dev/null 2>&1; then
    green "Detected apt (Debian/Ubuntu)"
  elif command -v dnf >/dev/null 2>&1; then
    green "Detected dnf (Fedora)"
  else
    warn "Neither apt-get nor dnf found — unrecognized distro, package hints below may not apply."
  fi

  # No reliable official apt/dnf package for Watchman; skip it on Linux,
  # Node's fallback file watcher is fine for a project this size.
  if command -v watchman >/dev/null 2>&1; then
    green "Watchman ($(watchman --version))"
  else
    warn "Watchman not found (optional here — no reliable distro package; Node's watcher is fine)."
  fi

  # The one gotcha that doesn't exist on macOS: desktop firewalls blocking the
  # Metro dev server port the phone connects to over LAN.
  if command -v ufw >/dev/null 2>&1; then
    warn "ufw detected — if it's enabled, allow Metro's port: sudo ufw allow 8081/tcp"
  fi
  if command -v firewall-cmd >/dev/null 2>&1; then
    warn "firewalld detected (on by default on Fedora Workstation) — if active, allow Metro's port:"
    echo "    sudo firewall-cmd --add-port=8081/tcp --permanent && sudo firewall-cmd --reload"
  fi
  echo "   If LAN mode still doesn't connect, fall back to: npx expo start --tunnel"
fi

# .env (all platforms)
echo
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
  if [ "$OS" = "Darwin" ]; then
    green "All set. Try: npx expo run:ios  (or: npx expo start --web)"
  else
    green "All set. Try: npx expo start --web  (or: npx expo start, then scan the QR with Expo Go)"
  fi
else
  warn "Fix the items marked above, then re-run this script."
fi
