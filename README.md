# Oefening agents: de dagjeuit-planner

Een kleine agent in de terminal, los van je chatbotproject. Hij plant een dagje uit met vier tools: het weer, activiteiten, reistijd en boeken. Alle gegevens zijn verzonnen, je hebt alleen een OpenAI API key nodig.

## Starten

1. `npm install`
2. Kopieer `.env.example` naar `.env.local` en vul je `OPENAI_API_KEY` in.
3. `npm start`

Typ je vraag na `jij >`. Met `/nieuw` begin je een nieuw gesprek, met `/stop` stop je. Na elke vraag zie je per stap welke tools de agent kiest:

```
jij > Wat is het weer zaterdag in Utrecht?
  [stap 1] weer {"stad":"Utrecht","dag":"zaterdag"}
  [stap 2] antwoord (84 tekens)

agent > Zaterdag regent het in Utrecht, het wordt 10 graden.
```

## Bestanden

| Bestand | Wat | Aanpassen? |
|---|---|---|
| `src/agent.ts` | de agent: instructie, tools, `toolApproval`, `prepareStep`, `stopWhen` en het loggen | ja, hier doe je de opdrachten |
| `src/tools.ts` | de vier tools met verzonnen gegevens | alleen bij opdracht 8 |
| `src/chat.ts`, `src/runtime.ts` | de chat in de terminal en het goedkeuren van tools | nee |

Zie `OPDRACHTEN.md` voor de opdrachten in de les, en `HUISWERK.md` voor de huiswerkopdracht. Daarin bouw je een agent voor je eigen eindopdracht, en kun je dit project als sjabloon gebruiken.
