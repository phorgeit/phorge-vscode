import * as vscode from 'vscode';

export var arcanist_exec_module: any;

export interface ExecResult {
    stdout: string;
    stderr: string;
    exitCode: number;
}

export interface ConduitResponse {
    error?: string; // TODO check
    errorMessage?: string; // TODO check
    response: any;
}

export async function arc(args: string[], cwd?: string): Promise<ExecResult> {
    return vscode.commands.executeCommand("arc-vscode.invokeArc", args, cwd);
}

export async function callConduit(method: string, body: object, cwd?: string) :Promise<ConduitResponse> {
    // TODO
    throw new Error("TODO");
}
