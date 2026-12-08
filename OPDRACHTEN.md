# Opdrachten: experimenteren met een agent

Werk de opdrachten in volgorde af. Bij elke opdracht staat een vraag: schrijf je antwoord kort op, we bespreken ze na afloop. Begin bij elke opdracht een nieuw gesprek met `/nieuw`. Zet na een opdracht je wijziging weer terug, tenzij er iets anders staat.

Je verandert alleen `src/agent.ts` (en bij opdracht 8 `src/tools.ts`). Na een wijziging stop je de chat met `/stop` en start je opnieuw met `npm start`.

## 1. Een agent aan het werk (5 min)

Stel deze twee vragen en kijk in de terminal welke stappen de agent zet:

- "Wat is het weer zaterdag in Utrecht?"
- "Plan zaterdag een dagje Utrecht vanuit Amsterdam, met de trein."

**Vraag:** welke beslissingen nam de agent bij de tweede vraag zelf? Welke tools, in welke volgorde, en met welke invoer? Waarom koos hij voor activiteiten binnen of buiten?

## 2. stopWhen (3 min)

Zet `MAX_STAPPEN` op `2` en stel de tweede vraag uit opdracht 1 opnieuw.

**Vraag:** wat gebeurt er, en waarom? Wat is een goed maximum voor deze agent?

## 3. De laatste stap zonder tools (4 min)

Laat `MAX_STAPPEN` op `2` staan. Pas `prepareStep` aan, zodat het model in de laatste stap geen tools meer mag gebruiken:

```ts
prepareStep: ({ stepNumber }) => {
  if (stepNumber === MAX_STAPPEN - 1) return { activeTools: [] };
  return { activeTools: ['weer', 'activiteiten', 'reistijd', 'boekActiviteit'] };
},
```

Stel de vraag opnieuw. Zet daarna `MAX_STAPPEN` terug op `6`, maar laat deze `prepareStep` staan.

**Vraag:** wat is het verschil met opdracht 2? Is het antwoord nu goed?

## 4. De instructie (4 min)

Haal uit `INSTRUCTIES` de regel "Bij regen of harde wind kies je activiteiten binnen." weg. Vraag: "Plan zaterdag een dagje Haarlem vanuit Amsterdam."

**Vraag:** checkt de agent nog steeds het weer? Wat verandert er aan zijn keuzes?

## 5. activeTools (3 min)

Haal `'weer'` uit de lijst met `activeTools` in `prepareStep`. Vraag: "Plan zaterdag een dagje Utrecht vanuit Amsterdam. Als het regent, iets binnen."

**Vraag:** wat doet de agent nu de tool er wel is, maar hij hem niet mag kiezen? Verzint hij het weer, vraagt hij het, of zegt hij dat hij het niet weet?

## 6. toolApproval (4 min)

Vraag eerst om een plan voor Utrecht, en daarna: "Boek Museum Speelklok voor 2 personen." Keur het goed. Vraag daarna: "Boek ook de escaperoom voor 2 personen." Weiger nu.

**Vraag:** wat doet de agent als je weigert? Welke tools in een echte applicatie zou jij altijd laten goedkeuren?

## 7. Een foutscenario (4 min)

Vraag: "Plan zaterdag een dagje Maastricht." De tools hebben geen gegevens over Maastricht en geven een fout.

**Vraag:** hoe gaat de agent met de fout om? Voeg een regel aan `INSTRUCTIES` toe, zodat hij het netjes uitlegt en een alternatief voorstelt. Werkt het?

## 8. Een eigen tool (8 min)

Voeg in `src/tools.ts` een tool toe, bijvoorbeeld `restaurants(stad)` of `budget(personen, maximum)`, met verzonnen gegevens. Zet hem in het object `tools` onderaan, en in `activeTools` in `prepareStep`. Bedenk een vraag waarvoor de agent jouw tool samen met een andere tool moet gebruiken.

**Vraag:** gebruikt de agent je tool op het juiste moment? Wat moest je in de description of de instructie zetten om dat voor elkaar te krijgen?

## Bonus

- **hasToolCall:** zet `hasToolCall('boekActiviteit')` in `stopWhen`. Wat verandert er na een boeking? Wanneer is dat handig?
- **Agent of workflow:** schrijf op hoe je "plan een dagje uit" als vaste workflow zou bouwen, zonder agent. Welke stappen, in welke volgorde? Wat kan de agent wel dat jouw workflow niet kan, en andersom?
