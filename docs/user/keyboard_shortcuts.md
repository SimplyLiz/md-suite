# Keyboard Shortcuts

## Modes

The extension offers two keybinding modes, configurable in Settings (`Cmd+,`) → search "mdPreviewToggle.mode":

| Mode | Description |
|------|-------------|
| `additional` (default) | Uses separate shortcuts that don't conflict with VS Code |
| `integration` | Replaces VS Code's default `Cmd+Shift+V` behavior |

---

## Additional Mode (Default)

| Action | macOS | Windows/Linux |
|--------|-------|---------------|
| Toggle preview (in-place) | `Cmd+Shift+M` | `Ctrl+Shift+M` |
| Open preview side-by-side | `Cmd+K V` | `Ctrl+K V` |

---

## Integration Mode

| Action | macOS | Windows/Linux |
|--------|-------|---------------|
| Toggle preview (in-place) | `Cmd+Shift+V` | `Ctrl+Shift+V` |
| Open preview side-by-side | `Cmd+K V` | `Ctrl+K V` |

**Note:** Integration mode may require removing VS Code's default keybinding. See [Common Issues](common_issues.md#toggle-doesnt-work-in-integration-mode).

---

## Context-Aware Behavior

The same shortcut performs different actions based on context:

| Context | Action |
|---------|--------|
| Markdown source file focused | Opens preview (replaces current tab) |
| Markdown preview focused | Returns to source (replaces current tab) |

This provides true toggle behavior without opening new tabs.

---

## Customizing Shortcuts

To change the default shortcuts:

1. Open Keyboard Shortcuts: `Cmd+K Cmd+S`
2. Search for `mdPreviewToggle`
3. Double-click on the shortcut you want to change
4. Press your desired key combination
5. Press Enter to confirm

### Available Commands

| Command | Description |
|---------|-------------|
| `mdPreviewToggle.showPreview` | Switch from source to preview |
| `mdPreviewToggle.showSource` | Switch from preview to source |
| `mdPreviewToggle.previewSide` | Open preview in split view |
