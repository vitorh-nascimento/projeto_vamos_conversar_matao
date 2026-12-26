// Compila sem Notion e roda os testes em sequência.
import { spawnSync } from "node:child_process";
import { AMBIENTE_VAZIO, NEXT, RAIZ } from "./apoio.mjs";

const opcoes = {
  cwd: RAIZ,
  stdio: "inherit",
  env: { ...process.env, ...AMBIENTE_VAZIO },
};
const build = spawnSync(process.execPath, [NEXT, "build"], opcoes);
if (build.status !== 0) process.exit(build.status ?? 1);

const testes = spawnSync(
  process.execPath,
  ["--test", "--test-concurrency=1", "tests/*.test.mjs"],
  opcoes
);
process.exit(testes.status ?? 1);
