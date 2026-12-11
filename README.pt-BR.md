<p align="center">
  <a href="https://github.com/ayghri/i-have-adhd"><img src="assets/logo.png" alt="Original i-have-adhd logo" width="140"></a>
</p>

<h1 align="center">I Have ADHD — ChatGPT</h1>

<p align="center"><strong>A resposta primeiro. Etapas claras. Menos distrações.</strong></p>

<p align="center">
  <a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/license-MIT-22c55e?style=flat-square"></a>
  <a href="plugin.json"><img alt="Version 0.5.1" src="https://img.shields.io/badge/version-0.5.1-6366f1?style=flat-square"></a>
  <a href="#como-usar"><img alt="ChatGPT adaptation" src="https://img.shields.io/badge/ChatGPT-adaptation-0f766e?style=flat-square"></a>
  <a href="skills/i-have-adhd/SKILL.md"><img alt="Skills only" src="https://img.shields.io/badge/format-skill--only-64748b?style=flat-square"></a>
  <a href="https://github.com/venvanse30mg/i-have-adhd-chatgpt/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/venvanse30mg/i-have-adhd-chatgpt?style=flat-square"></a>
</p>

<p align="center">
  <a href="README.md">English</a> ·
  <a href="https://github.com/ayghri/i-have-adhd">Projeto original</a> ·
  <a href="https://github.com/venvanse30mg/i-have-adhd-chatgpt/archive/refs/heads/main.zip">Baixar ZIP</a>
</p>

---

Adaptação não oficial, com assistência de IA, de [ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd) para ChatGPT. Preserva as dez regras originais, a política de ativação explícita e a licença MIT. Para qualquer pessoa que prefira respostas práticas e fáceis de acompanhar; não é necessário diagnóstico.

## Veja a diferença

Os exemplos abaixo são ilustrativos, não capturas de tela nem resultados de testes.

### Exemplo 1 · Corrigir um script

| Antes — resposta comum | Depois — estilo i-have-adhd |
| :--- | :--- |
| Existem várias razões pelas quais o script pode estar falhando. O problema pode estar relacionado à configuração, aos parâmetros de entrada ou às dependências. Antes de prosseguir, vale explorar cada possibilidade e avaliar as configurações atuais. | **Confira primeiro os parâmetros obrigatórios.**<br><br>1. Abra as configurações do script.<br>2. Confira os parâmetros.<br>3. Execute o script novamente.<br><br>**Próximo passo:** Envie o primeiro erro, se houver. |

### Exemplo 2 · Retomar uma tarefa

| Antes — resposta comum | Depois — estilo i-have-adhd |
| :--- | :--- |
| Já avançamos no relatório e ainda existem alguns pontos para resolver. Podemos revisar os gráficos, conferir os dados ou começar a escrever a conclusão. | **2 de 3 etapas concluídas.**<br><br>✅ Coletar dados<br>✅ Elaborar análise<br>⬜ Conferir gráficos<br><br>**Próximo passo:** Abra o primeiro gráfico e verifique os rótulos. |

## O que muda

| Princípio | Na prática |
| :--- | :--- |
| **Ação primeiro** | Colocar a resposta útil ou a ação principal no início. |
| **Etapas claras** | Dividir tarefas em ações simples. |
| **Progresso visível** | Mostrar o que já foi feito e o que falta. |
| **Menos ruído** | Evitar introduções, tangentes e despedidas desnecessárias. |
| **Próximo passo** | Quando a tarefa estiver incompleta, indicar uma ação concreta. |

As dez regras completas estão no [SKILL.md](skills/i-have-adhd/SKILL.md). A profundidade é preservada quando uma tarefa exige explicações completas.

## Como usar

### Usar a skill no ChatGPT

**Opção A — Plugin personalizado** (se disponível na sua conta)

1. [Baixe o repositório em ZIP](https://github.com/venvanse30mg/i-have-adhd-chatgpt/archive/refs/heads/main.zip).
2. Utilize o recurso de criação ou importação de plugins personalizados disponível na sua conta.
3. Selecione o plugin e solicite a ativação.

```text
Ative a skill i-have-adhd nesta conversa.
```

**Opção B — Sem instalar plugin**

Abra o [SKILL.md](skills/i-have-adhd/SKILL.md), copie o conteúdo para uma conversa e peça ao ChatGPT que siga as instruções.

Para solicitar o retorno ao estilo normal:

```text
normal mode
```

> [!NOTE]
> O código é público no GitHub, mas não está publicado no catálogo de plugins do ChatGPT. A disponibilidade de plugins personalizados depende da conta. Um pacote privado foi criado com sucesso; o comportamento entre conversas e o fluxo de instalação pública ainda não foram validados de forma independente.

## Estrutura do projeto

```text
i-have-adhd-chatgpt/
├── assets/logo.png
├── skills/i-have-adhd/
│   ├── SKILL.md
│   └── agents/openai.yaml
├── .codex-plugin/plugin.json
├── plugin.json
├── README.md
├── README.pt-BR.md
└── LICENSE
```

## Alterações em relação ao original

O manifesto portátil e os metadados de compatibilidade foram adaptados. A skill original, a política de ativação e a licença foram preservadas. Os hooks locais e instaladores específicos de outras plataformas foram omitidos. Nenhum servidor externo, executável ou credencial está incluído.

## Testes e limitações

A [suíte de avaliação](evals/README.md) inclui os 14 casos originais, cinco cenários de ativação e persistência no ChatGPT e um avaliador offline. Consulte [resultados](evals/RESULTS.md) e [changelog](CHANGELOG.md). Nenhum teste A/B independente foi executado. Ativação pelo seletor e solicitação explícita; comandos de barra são específicos de outros ambientes. A desativação por texto e a persistência são comportamentos conversacionais, não controles garantidos; se necessário, abra uma nova conversa sem selecionar o plugin. Estimativas de tempo devem ser fundamentadas e referir-se ao trabalho humano, não a promessas de execução futura.

## Créditos e licença

Skill e logo originais: [Ayoub Ghriss](https://github.com/ayghri) / [ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd). Adaptação mantida por [venvanse30mg](https://github.com/venvanse30mg), com assistência de IA. Distribuída sob a [licença MIT original](LICENSE).

Esta é uma adaptação não oficial, não uma ferramenta médica nem um produto oficial da OpenAI ou do autor original.

<p align="center">Se o projeto for útil, considere dar uma estrela e apoiar também <a href="https://github.com/ayghri/i-have-adhd">o projeto original</a>.</p>
