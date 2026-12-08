// De agent. Dit is het bestand waarin je de opdrachten uit OPDRACHTEN.md uitvoert.
// Een agent is een LLM dat in een loop tools aanroept: het model kiest een tool, krijgt het resultaat terug,
// en beslist opnieuw: nog een tool, of het antwoord.
import { openai } from '@ai-sdk/openai';
import { isStepCount, ToolLoopAgent } from 'ai';
import { tools } from './tools';

// De agent-instructie. Opdracht 4 en 7 gaan over deze tekst.
const INSTRUCTIES = `Je bent een planner voor een dagje uit in Nederland.
Gebruik altijd de tools voor het weer, activiteiten en reistijden, en verzin die gegevens nooit zelf.
Bij regen of harde wind kies je activiteiten binnen.
Boek alleen iets als de gebruiker daar expliciet om vraagt.
Antwoord in het Nederlands, kort en overzichtelijk, met de reistijd, de activiteiten en de kosten.`;

// Opdracht 2: het maximum aantal stappen. Een stap is één aanroep van het model: één of meer tools, of het antwoord.
const MAX_STAPPEN = 6;

export const agent = new ToolLoopAgent({
    model: openai('gpt-4o-mini'),
    instructions: INSTRUCTIES,
    tools,

    // Opdracht 6: deze tool voert pas uit als jij hem in de terminal goedkeurt.
    toolApproval: {
        boekActiviteit: 'user-approval',
    },

    // Opdracht 3 en 5: prepareStep draait vóór elke stap. Hier bepaal je welke tools het model in die stap mag kiezen.
    prepareStep: () => {
        return { activeTools: ['weer', 'activiteiten', 'reistijd', 'boekActiviteit'] };
    },

    // Opdracht 2: stopWhen is een OF-lijst. De agent stopt zodra één van de condities waar is.
    stopWhen: [isStepCount(MAX_STAPPEN)],

    // Na elke stap: welke tools koos het model, met welke invoer? Of schreef het het antwoord?
    onStepEnd: ({ stepNumber, toolCalls, content, text }) => {
        const stap = `  [stap ${stepNumber + 1}]`;
        if (toolCalls.length === 0) {
            console.log(stap, `antwoord (${text.length} tekens)`);
        }
        for (const aanroep of toolCalls) {
            console.log(stap, aanroep.toolName, JSON.stringify(aanroep.input));
        }
        for (const deel of content) {
            if (deel.type === 'tool-error') {
                console.log(stap, `fout in ${deel.toolName}:`, deel.error instanceof Error ? deel.error.message : deel.error);
            }
        }
    },
});
