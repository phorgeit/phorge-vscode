import * as vscode from 'vscode';

import type * as qnf from './imports/quick-new-file';

export async function register(context: vscode.ExtensionContext) {
    const ext = vscode.extensions.getExtension('avive.quick-new-file');
    if (!ext) {
        return;
    }
    let api: qnf.QuickNewFileExtensionApi = await ext.activate();

    api.registerFileMakerProvider(createFileMakers());
}


function createFileMakers(): qnf.FileMakerProvider {

    return {
        maker(reference: vscode.TextDocument) {
            switch (reference.languageId) {
                case 'php':
                    return new PhorgePhpFileMaker();
            }

            return null;
        },

        order() { return 800; }
    };
}

class PhorgePhpFileMaker implements qnf.NewFileMaker {
    createNewContent(runner: qnf.NewFileMakerRunner): string {

        const declarationRe = new RegExp(
            /(?<modifier>final|abstract)?\s*/.source +
            /(?<type>class|trait|interface)\s*/.source +
            /(?<typename>\w*)\s*/.source +
            /(extends\s*(?<parent>\w*))?/.source
        );

        const body = ['<?php', ''];
        const typeName = runner.getBaseFilename();

        const match = declarationRe.exec(runner.reference.getText());
        if (match?.groups) {
            const type = match.groups['type'];
            const definition = [
                match.groups['modifier'],
                type,
                typeName,
            ];

            if (type == 'class') {
                const parent = match.groups['parent'] ?? 'Phobject';
                definition.push('extends', parent);
            }
            definition.push('{');

            body.push(
                definition.join(' ').trim(),
                '  ',
                '}');
        }

        const lineCount = body.length;
        if (lineCount > 3) {
            runner.selection = new vscode.Selection(lineCount - 2, 999, lineCount - 2, 999);
        }

        return body.join('\n').trim() + '\n';;
    }

}
