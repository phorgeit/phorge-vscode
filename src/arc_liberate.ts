import * as vscode from 'vscode';

import { arc } from './exec_arc';

var LOG: vscode.OutputChannel;

export function setup(log: vscode.OutputChannel) : Array<vscode.Disposable> {
    LOG = log;
    return [
        vscode.commands.registerCommand('phorge-vscode.liberate', runLiberate),
    ];
}

export async function runLiberate() {
    let config = vscode.workspace.getConfiguration('phorge-vscode.liberate');
    let command = (config.command as string).split(' ');

    let map_files = await find_map_files();

    for (let map of map_files) {
        if (map.scheme !== "file") { continue; }
        // I hate this
        let path = map.fsPath.substring(0, (map.fsPath.length - '__phutil_library_init__.php'.length));
        LOG.appendLine(`Running arc liberate ${path}`);
        var execResult = await arc([...command, '--', path]);

        // arc-liberate doesn't believe in exit codes.
        var last_line = execResult.stderr.split(/\r\n|\r|\n/).at(-1);
        if (last_line?.match(/^\s*DONE/)) {
            vscode.window.showInformationMessage(`arc liberate is happy about ${path}.`);
        } else {
            vscode.window.showErrorMessage(`arc liberate failed: in ${path}:` + last_line);
            LOG.appendLine(`arc liberate failed: ${execResult.stderr}`);
        }
    }
}

async function find_map_files() {
    return vscode.workspace.findFiles('**/__phutil_library_init__.php');
}
