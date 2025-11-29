import { model } from '@lib/gemini';

export const aiService = {
    // FR-040: AI Summary Generation
    async generateIssueSummary(description: string): Promise<string> {
        if (description.length <= 10) {
            throw new Error('Description is too short for summary generation.');
        }

        const prompt = `Summarize the following issue description in 2-4 sentences:\n\n${description}`;
        try {
            const result = await model.generateContent(prompt);
            const response = await result.response;
            return response.text();
        } catch (error) {
            console.error('AI Summary Error:', error);
            throw new Error('Failed to generate summary.');
        }
    },

    // FR-041: AI Solution Suggestion
    async suggestSolution(description: string): Promise<string> {
        if (description.length <= 10) {
            throw new Error('Description is too short for solution suggestion.');
        }

        const prompt = `Suggest a technical approach or solution for the following issue:\n\n${description}`;
        try {
            const result = await model.generateContent(prompt);
            const response = await result.response;
            return response.text();
        } catch (error) {
            console.error('AI Suggestion Error:', error);
            throw new Error('Failed to generate solution suggestion.');
        }
    },

    // FR-043: AI Auto-Label
    async suggestLabels(title: string, description: string, existingLabels: string[]): Promise<string[]> {
        const prompt = `
      Given the following issue title and description, suggest up to 3 relevant labels from the provided list.
      Return ONLY the labels as a comma-separated list. If no labels match, return nothing.

      Title: ${title}
      Description: ${description}
      
      Available Labels: ${existingLabels.join(', ')}
    `;

        try {
            const result = await model.generateContent(prompt);
            const response = await result.response;
            const text = response.text();
            return text.split(',').map(l => l.trim()).filter(l => existingLabels.includes(l));
        } catch (error) {
            console.error('AI Label Error:', error);
            return [];
        }
    },

    // FR-044: AI Duplicate Detection
    // Note: This requires sending all existing issue titles to the LLM or using embeddings.
    // For MVP, sending titles is feasible if list is small.
    async detectDuplicates(title: string, existingIssues: { id: string, title: string }[]): Promise<string[]> {
        if (existingIssues.length === 0) return [];

        const issuesList = existingIssues.map(i => `- [${i.id}] ${i.title}`).join('\n');
        const prompt = `
      Check if the new issue title is semantically similar to any of the existing issues.
      Return the IDs of similar issues as a comma-separated list. If none, return "None".

      New Issue Title: ${title}

      Existing Issues:
      ${issuesList}
    `;

        try {
            const result = await model.generateContent(prompt);
            const response = await result.response;
            const text = response.text();
            if (text.includes('None')) return [];

            // Extract IDs (assuming simple format)
            // This is a bit fragile, but works for MVP
            return text.split(',').map(id => id.trim().replace(/[\[\]]/g, ''));
        } catch (error) {
            console.error('AI Duplicate Error:', error);
            return [];
        }
    },

    // FR-045: AI Comment Summary
    async summarizeComments(comments: string[]): Promise<string> {
        if (comments.length < 5) {
            throw new Error('Not enough comments to summarize.');
        }

        const commentsText = comments.join('\n---\n');
        const prompt = `
      Summarize the following discussion thread in 3-5 sentences. Highlight key decisions if any.

      ${commentsText}
    `;

        try {
            const result = await model.generateContent(prompt);
            const response = await result.response;
            return response.text();
        } catch (error) {
            console.error('AI Comment Summary Error:', error);
            throw new Error('Failed to summarize comments.');
        }
    }
};
