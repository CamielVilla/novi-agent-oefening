// Kant-en-klaar: een chat in de terminal met de agent uit agent.ts. Start met: npm start
// Je hoeft dit bestand niet te veranderen.
import { createInterface } from 'node:readline/promises';
import type { ModelMessage } from 'ai';
import { agent } from './agent';
import { voerUit } from './runtime';

// De key uit .env.local laden (Node 20.12 of nieuwer)
try {
    process.loadEnvFile('.env.local');
} catch {
    // geen .env.local: hieronder volgt een duidelijke melding
}

if (!process.env.OPENAI_API_KEY) {
    console.error('OPENAI_API_KEY ontbreekt. Kopieer .env.example naar .env.local en vul je key in.');
    process.exit(1);
}

const terminal = createInterface({ input: process.stdin, output: process.stdout });
// Ctrl+C of Ctrl+D: netjes stoppen
terminal.on('close', () => process.exit(0));
let berichten: ModelMessage[] = [];

console.log('Dagjeuit-planner. Typ je vraag. /nieuw begint een nieuw gesprek, /stop stopt.\n');

while (true) {
    const vraag = (await terminal.question('jij > ')).trim();
    if (!vraag) continue;
    if (vraag === '/stop') break;
    if (vraag === '/nieuw') {
        berichten = [];
        console.log('Nieuw gesprek.\n');
        continue;
    }

    berichten.push({ role: 'user', content: vraag });
    try {
        const antwoord = await voerUit(agent, berichten, async (toolNaam, invoer) => {
            const keuze = await terminal.question(`\n  Goedkeuren: ${toolNaam} ${JSON.stringify(invoer)}? (j/n) `);
            const goedgekeurd = keuze.trim().toLowerCase().startsWith('j');
            console.log(goedgekeurd ? '  [goedgekeurd, de tool wordt uitgevoerd]' : '  [geweigerd]');
            return goedgekeurd;
        });
        console.log(`\nagent > ${antwoord}\n`);
    } catch (error) {
        console.error('\nEr ging iets mis:', error instanceof Error ? error.message : error, '\n');
    }
}

terminal.close();
