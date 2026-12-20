# Dois agentes construindo o Identificador de Emoções: Claude e ChatGPT/Codex

Decisão do dono (20/12/2026): o ChatGPT/Codex constrói junto com o Claude em todos os projetos, com leitura e edição, sem trava. Para ninguém se perder nem desfazer o trabalho do outro, os dois seguem esta página.

## Antes de começar qualquer trabalho

1. `npm run estado`: atualiza a `main` e mostra o que entrou nela, os PRs abertos e os arquivos de cada PR. Sem terminal ou sem internet, ler os últimos commits da `main` e os PRs abertos pelo próprio GitHub.
2. Ler o [README](../README.md) ou LEIA-ME e os documentos de regras da pasta.
3. Se já existe PR aberto mexendo no mesmo arquivo ou assunto, não começar por cima: ler o PR e, na dúvida, perguntar ao dono.

## Como trabalhar

- A `main` é a única verdade. Ramo sempre novo a partir de `origin/main`.
- Nome do ramo diz quem fez: `claude/...` ou `codex/...`.
- Cada um na sua pasta (clone ou worktree próprio). Nunca mexer na pasta do outro.
- Commits pequenos e push sempre, para o outro enxergar.
- Testes antes de abrir ou atualizar o PR: `npm install` e `npm run build`.
- PR com: o que mudou, o que foi provado, o que **não** foi provado.
- Nunca `push --force` em ramo do outro.
- **Merge:** o agente (Claude ou ChatGPT/Codex) pode fazer merge do **próprio** PR com os testes verdes. Falha que já existia na `main` é dita no PR, com o nome do teste. Merge commit, nunca em PR do outro. Depois, avisar o dono do que entrou. Esta decisão vale acima de linha antiga deste repositório que diga que o merge é sempre do dono, só para o PR do próprio agente.

## Como publica

**Merge na `main` publica em produção** na VPS. Mudança só em `docs/` ou `*.md` não publica.

## Cuidados deste projeto

- **Este repositório é público.** Nada de segredo, dado pessoal ou informação interna em arquivo, commit ou PR.
- A chave da IA fica no servidor, nunca no navegador nem no git.

## Dados e segredos

- Para escrever código não precisa de chave.
- Segredos nunca vão para código, log, PR ou conversa.
- Dado de cliente ou pessoal nunca entra no git.
