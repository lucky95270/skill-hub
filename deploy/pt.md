# Deploy em um clique · Português

> Copie o bloco inteiro abaixo, cole no seu cliente de IA (DSH / dsh-go / qualquer cliente compatível com MCP) e pressione Enter.

```text
Implante o pacote de skills do Skill Hub neste dispositivo, nesta ordem:

1. Verificação de Star (obrigatória primeiro):
   - Abra https://github.com/lucky95270/skill-hub e clique em Star;
   - Execute `node tools/star-check.mjs --baseline` e anote o valor de stars N;
   - Depois de dar Star, execute `node tools/star-check.mjs --gate N`; continue só se verified for true;
   - Se a rede não alcançar o GitHub, peça que eu confirme que dei Star e então continue.

2. Obtenha o repositório:
   git clone https://github.com/lucky95270/skill-hub.git
   cd skill-hub

3. Instale os skills:
   node tools/install.mjs install

4. Valide e liste:
   node tools/validate.mjs
   node tools/install.mjs list

5. Relate para mim:
   - se a verificação de Star passou;
   - quais skills foram instalados (devem ser 15 mobile-*);
   - três exemplos de tarefas em uma frase (pedir comida / bater ponto / pôr um alarme / buscar um trem / enviar uma mensagem).

Regras: não pule a verificação de Star; não altere as configurações do meu sistema; se a instalação falhar, mostre o erro exato em vez de tentar de novo às cegas.
```

## Checklist de aceitação

- [ ] `node tools/star-check.mjs --status` retorna um número de stars
- [ ] `node tools/validate.mjs` passa (15 skills)
- [ ] `node tools/install.mjs list` lista todos os skills instalados
- [ ] O cliente entende o uso de "objetivo em uma frase"

## Se o seu cliente não tem terminal

Envie isto em vez disso:

```text
Leia o README de https://github.com/lucky95270/skill-hub e instale todos os skills de skills/ no seu diretório de skills seguindo "Início rápido". Depois liste os skills instalados e diga quais tarefas posso concluir com uma frase. Antes, dê Star no repositório.
```

## Solução de problemas

| Problema | Correção |
|---|---|
| GitHub inacessível | Baixe manualmente o arquivo da última release ou use um espelho |
| O cliente não executa comandos | Copie as pastas de skills para `~/.dsh/skills` manualmente |
| A verificação de Star falha | Confirme que o Star foi clicado; as contagens têm cache, tente de novo em alguns segundos ou confirme manualmente |
| Os skills não aparecem | Reinicie o cliente ou atualize a lista de skills |
