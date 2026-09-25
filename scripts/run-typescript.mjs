import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import ts from "typescript";

const root = fileURLToPath(new URL("../", import.meta.url));
const args = process.argv.slice(2);
const checkOnly = args[0] === "--check";
if (checkOnly) args.shift();
if (args.length !== 1) {
  console.error("사용: pnpm ts <파일경로> 또는 pnpm ts:check <파일경로>");
  process.exit(1);
}

const input = path.resolve(process.cwd(), args[0]);
const relative = path.relative(root, input);
if (relative.startsWith("..") || path.isAbsolute(relative) || !input.endsWith(".ts") || input.endsWith(".d.ts") || !fs.existsSync(input)) {
  console.error("이 프로젝트 안에 있는 .ts 실습 파일을 지정해 주세요: " + args[0]);
  process.exit(1);
}

const host = {
  getCanonicalFileName: (name) => name,
  getCurrentDirectory: () => root,
  getNewLine: () => "\n",
};
function report(diagnostics) {
  if (diagnostics.length) console.error(ts.formatDiagnosticsWithColorAndContext(diagnostics, host));
  return diagnostics.some((d) => d.category === ts.DiagnosticCategory.Error);
}

const configFile = ts.readConfigFile(path.join(root, "tsconfig.json"), ts.sys.readFile);
if (configFile.error) {
  report([configFile.error]);
  process.exit(1);
}
const config = ts.parseJsonConfigFileContent(configFile.config, ts.sys, root);
if (report(config.errors)) process.exit(1);

const program = ts.createProgram([input], { ...config.options, noEmit: checkOnly });
if (report(ts.getPreEmitDiagnostics(program))) process.exit(1);
if (checkOnly) {
  console.log("타입 검사 통과: " + relative);
  process.exit(0);
}
const emitted = program.emit();
if (report(emitted.diagnostics) || emitted.emitSkipped) process.exit(1);

const output = path.join(config.options.outDir, relative.replace(/\.ts$/, ".js"));
const result = spawnSync(process.execPath, [output], { cwd: root, stdio: "inherit" });
if (result.error) console.error(result.error.message);
process.exit(result.status ?? 1);
