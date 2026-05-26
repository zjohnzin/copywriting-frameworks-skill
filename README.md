# copywriting-frameworks-skill

Skill de **copywriting profissional** em pt-BR para Claude Code e Codex CLI. Reúne os principais frameworks de persuasão e vendas — Eugene Schwartz (níveis de consciência), Alex Hormozi (oferta irresistível), Dan Kennedy (resposta direta), AIDA, PAS, Hook-Story-Offer — além de templates de qualificação, big-idea, exemplos por nicho e referências de copy brasileira.

Use sempre que precisar escrever copy, página de captura, anúncio, e-mail marketing, VSL, headline, lead, carta de vendas, oferta, ou reescrever qualquer texto com foco em conversão.

## Instalação

### Global (Claude Code + Codex CLI)

```bash
npx github:zjohnzin/copywriting-frameworks-skill
```

Copia a skill para:

- `~/.claude/skills/copywriting-frameworks/`
- `~/.codex/skills/copywriting-frameworks/`

### Em um projeto específico

```bash
cd seu-projeto
npx github:zjohnzin/copywriting-frameworks-skill install project
```

Copia para `./.claude/skills/copywriting-frameworks/`.

### Todos os destinos

```bash
npx github:zjohnzin/copywriting-frameworks-skill install all
```

## Outros comandos

```bash
npx github:zjohnzin/copywriting-frameworks-skill list          # mostra onde está instalada
npx github:zjohnzin/copywriting-frameworks-skill uninstall     # remove de claude + codex
npx github:zjohnzin/copywriting-frameworks-skill help          # ajuda completa
```

## Targets disponíveis

| Target           | Caminho                                      |
| ---------------- | -------------------------------------------- |
| `claude`         | `~/.claude/skills/copywriting-frameworks/`   |
| `codex`          | `~/.codex/skills/copywriting-frameworks/`    |
| `project`        | `./.claude/skills/copywriting-frameworks/`   |
| `project-agents` | `./.agents/skills/copywriting-frameworks/`   |
| `all`            | todos acima                                  |

## Como a skill é ativada

No Claude Code, a skill é descoberta automaticamente quando o usuário menciona copy, copywriting, vendas, persuasão, headline, oferta, AIDA, PAS, Hormozi, Schwartz, Kennedy, big idea, VSL, página de captura, etc. — ou chama `/copywriting-frameworks` direto.

## Conteúdo

- `SKILL.md` — orquestração e quando aplicar cada framework
- `references/aida.md`
- `references/big-idea.md`
- `references/copy-brasileira.md`
- `references/examples-by-niche.md`
- `references/hook-story-offer.md`
- `references/hormozi-offer.md`
- `references/kennedy-direct-response.md`
- `references/pas.md`
- `references/qualification-templates.md`
- `references/schwartz-awareness.md`

## Licença

MIT.
