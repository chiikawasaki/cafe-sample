import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const localNode = join(root, '.tools/node/bin/node');
const astroCli = join(root, 'node_modules/astro/bin/astro.mjs');

function versionOk(version) {
	const [major, minor, patch] = version.replace(/^v/, '').split('.').map(Number);
	if (major > 22) return true;
	if (major < 22) return false;
	if (minor > 23) return true;
	if (minor < 23) return false;
	return patch >= 4;
}

const nodeBin = versionOk(process.version)
	? process.execPath
	: existsSync(localNode)
		? localNode
		: null;

if (!nodeBin) {
	console.error(
		`Astro 7 には Node.js 22.23.4 以上が必要です。現在は ${process.version} です。`,
	);
	process.exit(1);
}

const child = spawn(nodeBin, [astroCli, ...process.argv.slice(2)], {
	stdio: 'inherit',
	cwd: root,
});

child.on('exit', (code, signal) => {
	if (signal) {
		process.kill(process.pid, signal);
		return;
	}
	process.exit(code ?? 1);
});
