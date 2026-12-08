## Opdrachtbeschrijving

In de les heb je geëxperimenteerd met een agent die een dagje uit plant, en je hebt gezien dat de vacaturebot uit de vorige lessen eigenlijk al een agent was: een model dat in een loop tools aanroept en zelf beslist wat de volgende stap is. In deze opdracht bouw je een kleine agent voor je eigen eindopdracht. De eindopdracht vraagt een agent-based flow die met `stopWhen` zelfstandig meerdere stappen zet, en bij de verdediging moet je het ontwerp van je agent kunnen uitleggen. Daar werk je nu naartoe.

Gebruik het oefenproject `agent-oefening-dagjeuit` als sjabloon: kopieer het, en vervang de tools en de instructie door die van jouw casus. Je tools mogen verzonnen gegevens teruggeven, net als in de dagjeuit-planner. Zo werk je alleen aan de agent, zonder Next.js en database.

Wil je verder? Dan mag je je agent ook direct in je eigen Next.js-applicatie bouwen, met een `ToolLoopAgent` in een eigen bestand en `createAgentUIStreamResponse` in je chatroute. De uitwerking van de vacaturebot laat zien hoe dat eruitziet (`src/lib/agent/vacatureAgent.ts` en `src/app/api/chat/route.ts`).

Gebruik de officiële documentatie als uitgangspunt:

- [Vercel AI SDK-documentatie: Building Agents](https://ai-sdk.dev/docs/agents/building-agents)
- [Vercel AI SDK-documentatie: Loop Control](https://ai-sdk.dev/docs/agents/loop-control)
- [Anthropic: Building effective agents](https://www.anthropic.com/research/building-effective-agents)

Probeer niet alleen de code werkend te krijgen, maar ook te begrijpen wat je doet. Kom je dingen tegen die je niet begrijpt? Zoek direct op wat het is en wat het doet.

### 1. Ontwerp je agent

Schrijf eerst op, voordat je code schrijft:

- welke taak je agent uitvoert voor de gebruiker, bijvoorbeeld "een avond uit plannen op basis van stemming en budget";
- drie tools, met per tool een naam, wanneer het model hem moet gebruiken, welke invoer hij krijgt en wat hij teruggeeft. Minimaal één tool verandert iets, zoals opslaan, boeken of versturen;
- twee vragen van een gebruiker waarvoor je agent meerdere tools na elkaar nodig heeft.

> **Beantwoord de volgende vraag voordat je verdergaat:**
>
> Waarom past een agent bij deze taak, en niet een vaste workflow?

### 2. Bouw de tools en de agent

- Bouw je drie tools met `tool()`, een duidelijke `description` en een `inputSchema`.
- Maak een `ToolLoopAgent` met een agent-instructie, je tools en een eigen `stopWhen`.
- Laat de tool die iets verandert eerst goedkeuren door de gebruiker, met `toolApproval`.
- Log na elke stap welke tools de agent kiest, met `onStepEnd`, zoals in het oefenproject.

### 3. Meerdere stappen en foutscenario's

Zorg dat je agent de twee vragen uit onderdeel 1 oplost door zelf meerdere tools na elkaar te kiezen:

- Zet in de instructie dat het model bij een vraag met meerdere delen meerdere tools gebruikt. Zet bij een tool ook wat hij wél teruggeeft, zodat het model weet wanneer het nog verder moet zoeken.
- Kies een `isStepCount` die past bij je taken.
- Geef in `prepareStep` in de laatste stap geen tools mee, zodat het model altijd afsluit met een antwoord.

Test daarna drie foutscenario's, en zorg dat je agent zich er netjes bij gedraagt: een tool vindt niets, een tool geeft een fout, en de vraag van de gebruiker is onduidelijk.

Test elke vraag in een nieuw gesprek, en kijk in de terminal welke stappen je agent zet.

> **Beantwoord daarna de volgende vragen:**
>
> 1. Wat gebeurde er toen je `isStepCount` te laag zette?
> 2. Welk foutscenario ga je bij de demo van je eindopdracht laten zien?

### 4. Agentontwerp

Schrijf in je `README.md` een kort agentontwerp. Dit is een goede eerste versie voor het voorbereidingsdocument van je eindopdracht:

- de taak van je agent;
- je volledige agent-instructie, en welke regel het meeste effect had;
- een tabel met je tools: naam, wat hij doet, en wanneer het model hem gebruikt;
- je keuzes voor `stopWhen`, `prepareStep` en `toolApproval`, en waarom;
- hoe fouten worden afgehandeld;
- een tabel met je geteste vragen en foutscenario's: wat je verwachtte, welke stappen de agent zette, en of het klopte.

### Extra uitdaging

- Bouw je agent in je eigen Next.js-applicatie, met je echte API of database.
- Bouw een vaste reeks stappen als workflow-tool, zoals `vergelijkVacatures` in de vacaturebot.
- Maak een eigen stopconditie, bijvoorbeeld op een maximum aantal tokens per vraag.
- Bouw een workflow waarin een tweede aanroep van het model het resultaat van de eerste beoordeelt, en bij een lage score één verbeterronde (evaluator-optimizer).

### Inleveren

Lever de link naar de repository in met jouw werkende agent. In de `README.md` staan je ontwerp uit onderdeel 1, je antwoorden op de drie vragen en je agentontwerp uit onderdeel 4.

**Let op:** lever je API-keys nooit in. Neem ze niet op in je broncode, README.md, screenshots of Git-repository. De applicatie moet de sleutels uit `.env.local` lezen.
