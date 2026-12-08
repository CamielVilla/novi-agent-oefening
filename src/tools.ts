// De tools van de dagjeuit-planner. Alle gegevens zijn verzonnen, zodat je geen extra API-keys nodig hebt.
// Je hoeft dit bestand voor de oefening niet te veranderen, behalve bij de opdracht "eigen tool".
import { tool } from 'ai';
import { z } from 'zod';

const STEDEN = ['Amsterdam', 'Utrecht', 'Rotterdam', 'Den Haag', 'Haarlem'] as const;
type Stad = (typeof STEDEN)[number];

// Zoekt de stad op, ongeacht hoofdletters. Onbekende stad? Dan een fout, zodat je ook een foutscenario kunt testen.
function vindStad(naam: string): Stad {
    const stad = STEDEN.find((s) => s.toLowerCase() === naam.trim().toLowerCase());
    if (!stad) {
        throw new Error(`Geen gegevens voor ${naam}. Kies uit: ${STEDEN.join(', ')}.`);
    }
    return stad;
}

const WEER: Record<Stad, Record<'zaterdag' | 'zondag', { verwachting: string; temperatuur: number }>> = {
    Amsterdam: { zaterdag: { verwachting: 'bewolkt', temperatuur: 12 }, zondag: { verwachting: 'zon', temperatuur: 15 } },
    Utrecht: { zaterdag: { verwachting: 'regen', temperatuur: 10 }, zondag: { verwachting: 'zon', temperatuur: 16 } },
    Rotterdam: { zaterdag: { verwachting: 'zon', temperatuur: 14 }, zondag: { verwachting: 'regen', temperatuur: 11 } },
    'Den Haag': { zaterdag: { verwachting: 'harde wind', temperatuur: 11 }, zondag: { verwachting: 'bewolkt', temperatuur: 13 } },
    Haarlem: { zaterdag: { verwachting: 'regen', temperatuur: 10 }, zondag: { verwachting: 'zon', temperatuur: 15 } },
};

type Activiteit = { naam: string; soort: 'binnen' | 'buiten'; prijsPerPersoon: number; duurInUren: number };

const ACTIVITEITEN: Record<Stad, Activiteit[]> = {
    Amsterdam: [
        { naam: 'Rondvaart door de grachten', soort: 'buiten', prijsPerPersoon: 18, duurInUren: 1 },
        { naam: 'Wetenschapsmuseum Nemo', soort: 'binnen', prijsPerPersoon: 22, duurInUren: 3 },
        { naam: 'Fietstocht door het Vondelpark', soort: 'buiten', prijsPerPersoon: 12, duurInUren: 2 },
    ],
    Utrecht: [
        { naam: 'Domtoren beklimmen', soort: 'buiten', prijsPerPersoon: 13, duurInUren: 1 },
        { naam: 'Museum Speelklok', soort: 'binnen', prijsPerPersoon: 15, duurInUren: 2 },
        { naam: 'Escaperoom De Werfkelder', soort: 'binnen', prijsPerPersoon: 25, duurInUren: 1 },
        { naam: 'Suppen op de Kromme Rijn', soort: 'buiten', prijsPerPersoon: 20, duurInUren: 2 },
    ],
    Rotterdam: [
        { naam: 'Euromast', soort: 'buiten', prijsPerPersoon: 19, duurInUren: 1 },
        { naam: 'Markthal en foodtour', soort: 'binnen', prijsPerPersoon: 35, duurInUren: 3 },
        { naam: 'Watertaxi door de haven', soort: 'buiten', prijsPerPersoon: 10, duurInUren: 1 },
    ],
    'Den Haag': [
        { naam: 'Strandwandeling Scheveningen', soort: 'buiten', prijsPerPersoon: 0, duurInUren: 2 },
        { naam: 'Mauritshuis', soort: 'binnen', prijsPerPersoon: 20, duurInUren: 2 },
        { naam: 'Madurodam', soort: 'buiten', prijsPerPersoon: 21, duurInUren: 2 },
    ],
    Haarlem: [
        { naam: 'Teylers Museum', soort: 'binnen', prijsPerPersoon: 17, duurInUren: 2 },
        { naam: 'Stadswandeling langs de hofjes', soort: 'buiten', prijsPerPersoon: 8, duurInUren: 2 },
    ],
};

// Reistijd in minuten met de trein. Met de auto is het 0,8 keer zo lang, met de fiets 3,5 keer.
const TREIN: Record<string, number> = {
    'Amsterdam-Utrecht': 27, 'Amsterdam-Rotterdam': 41, 'Amsterdam-Den Haag': 50, 'Amsterdam-Haarlem': 15,
    'Utrecht-Rotterdam': 38, 'Utrecht-Den Haag': 40, 'Utrecht-Haarlem': 45,
    'Rotterdam-Den Haag': 24, 'Rotterdam-Haarlem': 55, 'Den Haag-Haarlem': 40,
};

export const weer = tool({
    description: 'Geeft de weersverwachting voor een stad op zaterdag of zondag.',
    inputSchema: z.object({
        stad: z.string().describe('De stad, bijvoorbeeld "Utrecht"'),
        dag: z.enum(['zaterdag', 'zondag']),
    }),
    execute: async ({ stad, dag }) => {
        const gevonden = vindStad(stad);
        return { stad: gevonden, dag, ...WEER[gevonden][dag] };
    },
});

export const activiteiten = tool({
    description: 'Zoekt activiteiten in een stad, binnen, buiten of allebei. Geeft per activiteit de prijs per persoon en de duur.',
    inputSchema: z.object({
        stad: z.string().describe('De stad, bijvoorbeeld "Utrecht"'),
        soort: z.enum(['binnen', 'buiten', 'allebei']),
    }),
    execute: async ({ stad, soort }) => {
        const gevonden = vindStad(stad);
        return ACTIVITEITEN[gevonden].filter((a) => soort === 'allebei' || a.soort === soort);
    },
});

export const reistijd = tool({
    description: 'Geeft de reistijd in minuten tussen twee steden, met de trein, de auto of de fiets.',
    inputSchema: z.object({
        van: z.string(),
        naar: z.string(),
        vervoer: z.enum(['trein', 'auto', 'fiets']),
    }),
    execute: async ({ van, naar, vervoer }) => {
        const a = vindStad(van);
        const b = vindStad(naar);
        if (a === b) return { van: a, naar: b, vervoer, minuten: 0 };
        const trein = TREIN[`${a}-${b}`] ?? TREIN[`${b}-${a}`];
        const factor = vervoer === 'trein' ? 1 : vervoer === 'auto' ? 0.8 : 3.5;
        return { van: a, naar: b, vervoer, minuten: Math.round(trein * factor) };
    },
});

export const boekActiviteit = tool({
    description: 'Boekt een activiteit voor een aantal personen. Alleen gebruiken als de gebruiker expliciet vraagt om te boeken.',
    inputSchema: z.object({
        stad: z.string(),
        activiteit: z.string().describe('De naam van de activiteit, precies zoals activiteiten hem teruggeeft'),
        aantalPersonen: z.number().int(),
    }),
    execute: async ({ stad, activiteit, aantalPersonen }) => {
        const gevonden = vindStad(stad);
        const a = ACTIVITEITEN[gevonden].find((x) => x.naam.toLowerCase() === activiteit.toLowerCase());
        if (!a) throw new Error(`De activiteit "${activiteit}" bestaat niet in ${gevonden}.`);
        return {
            bevestiging: `DJ-${Math.floor(1000 + Math.random() * 9000)}`,
            activiteit: a.naam,
            stad: gevonden,
            aantalPersonen,
            totaalprijs: a.prijsPerPersoon * aantalPersonen,
        };
    },
});

export const tools = { weer, activiteiten, reistijd, boekActiviteit };
