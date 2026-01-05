import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
    // Command: Show preview in place (closes source, opens preview)
    const showPreviewCmd = vscode.commands.registerCommand(
        'mdPreviewToggle.showPreview',
        async () => {
            const editor = vscode.window.activeTextEditor;
            if (!editor || editor.document.languageId !== 'markdown') {
                return;
            }

            const uri = editor.document.uri;
            const viewColumn = editor.viewColumn;

            // Close the current source editor
            await vscode.commands.executeCommand('workbench.action.closeActiveEditor');

            // Open preview in the same position
            await vscode.commands.executeCommand('markdown.showPreview', uri, {
                viewColumn: viewColumn,
                preserveFocus: false
            });
        }
    );

    // Command: Show source in place (closes preview, opens source)
    const showSourceCmd = vscode.commands.registerCommand(
        'mdPreviewToggle.showSource',
        async () => {
            // markdown.showSource handles going back to source from preview
            await vscode.commands.executeCommand('markdown.showSource');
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
