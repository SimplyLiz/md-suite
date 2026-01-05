# MD Suite

A customizable Markdown tools and QOL enhancements suite for VS Code.

## Features

### Preview Toggle

True **in-place toggling** between Markdown source and preview - no more tab clutter.

| Default VS Code | MD Suite |
|-----------------|----------|
| Opens new preview tab | Toggles same tab |
| Accumulates tabs | Zero clutter |
| Need to close preview manually | Press again to switch back |

**How it works:**
- Press shortcut once → switches to preview (replaces current tab)
- Press shortcut again → switches back to source (same tab)

## Installation

Install from the [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=SimplyLiz.md-suite) or search "MD Suite" in VS Code Extensions.

## Usage

### Keyboard Shortcuts

| Mode | Action | macOS | Windows/Linux |
|------|--------|-------|---------------|
| Additional (default) | Toggle preview | `Cmd+Shift+M` | `Ctrl+Shift+M` |
| Integration | Toggle preview | `Cmd+Shift+V` | `Ctrl+Shift+V` |
| Both | Preview side-by-side | `Cmd+K V` | `Ctrl+K V` |

### Title Bar Buttons

When editing a Markdown file:
- **Eye icon** - Toggle between source and preview
- **Split icon** - Open preview side-by-side

## Configuration

Open Settings (`Cmd+,`) and search for "mdPreviewToggle":

### `mdPreviewToggle.mode`

| Value | Description |
|-------|-------------|
| `additional` (default) | Uses `Cmd+Shift+M` - does not override VS Code defaults |
| `integration` | Replaces `Cmd+Shift+V` with true toggle behavior |

## Documentation

- [Keyboard Shortcuts](docs/user/keyboard_shortcuts.md)
- [Common Issues & Troubleshooting](docs/user/common_issues.md)

## Roadmap

MD Suite is designed to be a comprehensive Markdown productivity toolkit. Planned features:

- [ ] Table of Contents generation
- [ ] Smart link management
- [ ] Markdown linting presets
- [ ] Export options
- [ ] And more...

Have a feature request? [Open an issue](https://github.com/SimplyLiz/md-suite/issues)!

## Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

## License

MIT - TasteHub GmbH
