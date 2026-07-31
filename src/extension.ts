import * as vscode from 'vscode';
import * as liberate from './arc_liberate';
import * as spellcheck from './spellcheck';
import * as quicknewfile from './quick_new_file';

export function activate(context: vscode.ExtensionContext) {

	function d<T extends vscode.Disposable>(disposable: T) {
		context.subscriptions.push(disposable);
		return disposable;
	}

	const log = d(vscode.window.createOutputChannel("phorge"));

	context.subscriptions.push(...liberate.setup(log));

	spellcheck.register(context);
	quicknewfile.register(context);

}

export function deactivate() { }
