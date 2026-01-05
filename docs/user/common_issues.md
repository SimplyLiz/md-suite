# Common Issues

## Toggle doesn't work in Integration Mode

**Symptom:** You've set `mdPreviewToggle.mode` to `integration`, but pressing `Cmd+Shift+V` still opens a new preview tab instead of toggling in place.

**Cause:** VS Code's built-in keybinding for `markdown.showPreview` takes priority over the extension's keybinding.

**Solution:** Manually remove VS Code's default keybinding:

1. Open Keyboard Shortcuts: `Cmd+K Cmd+S`
2. Search for `markdown.showPreview`
3. Find the entry with `Cmd+Shift+V`
4. Right-click → **Remove Keybinding**
5. Reload VS Code

After this, the extension's toggle will work as expected.

---

## Toggle back to source doesn't work

**Symptom:** Pressing the shortcut switches from source to preview, but pressing it again doesn't switch back.

**Cause:** The extension uses `activeWebviewPanelId == 'markdown.preview'` to detect when the preview is focused. If another extension or VS Code update changes the webview panel ID, detection fails.

**Solution:**

1. Make sure you're focused on the preview tab (click on it)
2. Try the title bar button (code icon `</>`) instead of the keyboard shortcut
3. If neither works, check for extension conflicts or VS Code updates

---

## Buttons don't appear in title bar

**Symptom:** No eye or split icons visible when editing a `.md` file.

**Cause:** The extension may not be activated or installed correctly.

**Solution:**

1. Check if the extension is installed: Extensions panel → search "Markdown Preview Toggle"
2. Reload VS Code: `Cmd+Shift+P` → "Reload Window"
3. Ensure you're editing a file with `.md` extension
4. Check for conflicting extensions that modify the title bar

---

## Shortcut conflicts with other extensions

**Symptom:** The keyboard shortcut triggers a different action.

**Solution:**

1. Open Keyboard Shortcuts: `Cmd+K Cmd+S`
2. Search for your shortcut (`Cmd+Shift+M` or `Cmd+Shift+V`)
3. Check what commands are bound to it
4. Remove or rebind conflicting shortcuts
