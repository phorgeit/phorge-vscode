import * as vscode from 'vscode';


export async function register(context: vscode.ExtensionContext) {
    const cspell = vscode.extensions.getExtension('streetsidesoftware.code-spell-checker');
    if (cspell) {
        let api = await cspell.activate();
        api.registerConfig(context.asAbsolutePath('./resources/cspell-config.json'));
    }

}
