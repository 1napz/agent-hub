// Run untrusted, agent-generated code
const sandbox = await Sandbox.create();

const file = '/vercel/sandbox/code.mjs';
await sandbox.writeFiles([{ path: file, content: Buffer.from(code) }]);

const run = await sandbox.runCommand({ cmd: 'node', args: [file] });
console.log(run.exitCode, await run.stdout());

await sandbox.stop();