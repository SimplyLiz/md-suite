import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
    // Command: Show preview (from source)
    const showPreviewCmd = vscode.commands.registerCommand(
        'mdPreviewToggle.showPreview',
        () => {
            vscode.commands.executeCommand('markdown.showPreview');
        }
    );

    // Command: Show source (from preview)
    const showSourceCmd = vscode.commands.registerCommand(
        'mdPreviewToggle.showSource',
        () => {
            vscode.commands.executeCommand('markdown.showSource');
        }
    );

    // Command: Open preview to the side (split view)
    const previewSideCmd = vscode.commands.registerCommand(
        'mdPreviewToggle.previewSide',
        () => {
            vscode.commands.executeCommand('markdown.showPreviewToSide');
        }
    );

    context.subscriptions.push(showPreviewCmd, showSourceCmd, previewSideCmd);
}

export function deactivate() {}
