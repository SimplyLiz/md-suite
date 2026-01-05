#!/bin/zsh
set -e

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR"

echo "=== MD Suite - Deploy ==="

# Install dependencies
echo "Installing dependencies..."
npm install

# Compile TypeScript
echo "Compiling..."
npm run compile

# Check if vsce is available
if ! command -v vsce &> /dev/null; then
    echo "Installing vsce..."
    npm install -g @vscode/vsce
fi

# Package extension
echo "Packaging extension..."
vsce package --out md-suite.vsix

# Install to VS Code
echo "Installing to VS Code..."
code --install-extension md-suite.vsix --force

echo ""
echo "=== Done! ==="
echo "Reload VS Code: Cmd+Shift+P → 'Reload Window'"
echo "Open any .md file to see the preview buttons in the title bar."
