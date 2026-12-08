// Kant-en-klaar: laat de agent een vraag beantwoorden en regelt de goedkeuring voor tools met toolApproval.
// Je hoeft dit bestand niet te veranderen.
import type { Agent, ModelMessage, ToolApprovalResponse, ToolSet } from 'ai';

export type VraagGoedkeuring = (toolNaam: string, invoer: unknown) => Promise<boolean>;

// Voert de agent uit met het hele gesprek. Vraagt een tool om goedkeuring, dan vragen we het aan de gebruiker
// en draaien we de agent opnieuw met het antwoord erbij. Geeft het laatste antwoord van de agent terug.
export async function voerUit<TOOLS extends ToolSet>(
    agent: Agent<never, TOOLS>,
    berichten: ModelMessage[],
    vraagGoedkeuring: VraagGoedkeuring,
): Promise<string> {
    while (true) {
        const resultaat = await agent.generate({ messages: berichten });
        berichten.push(...resultaat.responseMessages);

        const verzoeken = resultaat.content.filter(
            (deel) => deel.type === 'tool-approval-request' && !deel.isAutomatic,
        );
        if (verzoeken.length === 0) {
            return resultaat.text;
        }

        const antwoorden: ToolApprovalResponse[] = [];
        for (const verzoek of verzoeken) {
            if (verzoek.type !== 'tool-approval-request') continue;
            const goedgekeurd = await vraagGoedkeuring(verzoek.toolCall.toolName, verzoek.toolCall.input);
            antwoorden.push({ type: 'tool-approval-response', approvalId: verzoek.approvalId, approved: goedgekeurd });
        }
        berichten.push({ role: 'tool', content: antwoorden });
    }
}
