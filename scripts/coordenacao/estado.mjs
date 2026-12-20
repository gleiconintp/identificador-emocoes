#!/usr/bin/env node
// Foto do repositório antes de começar qualquer trabalho (Claude, ChatGPT/Codex ou pessoa): o que entrou na branch
// principal, o que está em PR aberto e quais arquivos cada PR toca. Ver docs/DOIS_AGENTES.md. Só leitura.
import { execFileSync } from "node:child_process";

const rodar = (cmd, args) => execFileSync(cmd, args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], timeout: 60_000 }).trim();
const tentar = (titulo, fn) => {
  console.log(`\n== ${titulo}`);
  try {
    console.log(fn() || "(nada)");
  } catch (e) {
    console.log(`NÃO FOI POSSÍVEL LER: ${String(e.stderr || e.message).split("\n")[0]}. Não siga como se não houvesse nada: confira pelo GitHub.`);
    process.exitCode = 1;
  }
};

const principal = (() => {
  try {
    return rodar("git", ["symbolic-ref", "--short", "refs/remotes/origin/HEAD"]).replace(/^origin\//, "");
  } catch {
    for (const nome of ["main", "master"]) {
      try {
        rodar("git", ["rev-parse", "--verify", "-q", `refs/remotes/origin/${nome}`]);
        return nome;
      } catch {
        // tenta o próximo nome
      }
    }
    return "main";
  }
})();

tentar(`Atualizando a ${principal}`, () => (rodar("git", ["fetch", "-q", "origin", principal]), "ok"));
tentar(`Ramo atual e distância da ${principal} (atrás / à frente)`, () => `${rodar("git", ["branch", "--show-current"])}: ${rodar("git", ["rev-list", "--left-right", "--count", `origin/${principal}...HEAD`]).replace("\t", " / ")}`);
tentar(`Últimas 15 entradas na ${principal}`, () => rodar("git", ["log", `origin/${principal}`, "-15", "--date=format:%d/%m %H:%M", "--pretty=%h %ad %s"]));
tentar("PRs abertos e os arquivos de cada um", () => {
  const prs = JSON.parse(rodar("gh", ["pr", "list", "--state", "open", "--limit", "40", "--json", "number,title,headRefName,updatedAt,isDraft,files"]));
  return prs
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .map((p) => {
      const arquivos = p.files.map((f) => f.path);
      const lista = arquivos.slice(0, 12).map((f) => `      ${f}`).join("\n");
      const resto = arquivos.length > 12 ? `\n      … mais ${arquivos.length - 12}` : "";
      return `#${p.number}${p.isDraft ? " (rascunho)" : ""} [${p.headRefName}] ${p.title}\n${lista}${resto}`;
    })
    .join("\n");
});
