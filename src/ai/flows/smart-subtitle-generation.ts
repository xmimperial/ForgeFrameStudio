'use server';
/**
 * @fileOverview A Genkit flow for generating smart subtitles from an audio track.
 *
 * - generateSmartSubtitles - A function that handles the subtitle generation process.
 * - SmartSubtitleGenerationInput - The input type for the generateSmartSubtitles function.
 * - SmartSubtitleGenerationOutput - The return type for the generateSmartSubtitles function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartSubtitleGenerationInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "The audio track of a video clip, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  audioContentType: z
    .string()
    .describe(
      'The MIME type of the audio data (e.g., "audio/wav", "audio/mpeg"). This is used by the model for correct processing.'
    ),
});
export type SmartSubtitleGenerationInput = z.infer<typeof SmartSubtitleGenerationInputSchema>;

const SubtitleEntrySchema = z.object({
  start: z.number().describe('The start time of the subtitle in seconds.'),
  end: z.number().describe('The end time of the subtitle in seconds.'),
  text: z.string().describe('The transcribed text for the subtitle.'),
});

const SmartSubtitleGenerationOutputSchema = z.array(SubtitleEntrySchema).describe('A list of generated subtitles with start and end times.');
export type SmartSubtitleGenerationOutput = z.infer<typeof SmartSubtitleGenerationOutputSchema>;

export async function generateSmartSubtitles(input: SmartSubtitleGenerationInput): Promise<SmartSubtitleGenerationOutput> {
  return smartSubtitleGenerationFlow(input);
}

const subtitleGenerationPrompt = ai.definePrompt({
  name: 'subtitleGenerationPrompt',
  input: {schema: SmartSubtitleGenerationInputSchema},
  output: {schema: SmartSubtitleGenerationOutputSchema},
  model: 'googleai/gemini-1.5-flash-latest', // Using a multimodal model for audio processing
  config: {
    temperature: 0, // Aim for accurate transcription
    responseMimeType: 'application/json', // Request JSON output
  },
  prompt: `Transcribe the provided audio into basic subtitles, including start and end times in seconds.
Output the subtitles as a JSON array of objects, where each object has 'start', 'end', and 'text' fields.
The 'start' and 'end' values should be numbers representing seconds from the beginning of the audio.
Keep each subtitle entry concise, typically a sentence or a natural pause in speech.
Ensure the JSON output is valid and can be directly parsed.

Audio: {{media url=audioDataUri contentType=audioContentType}}`
});

const smartSubtitleGenerationFlow = ai.defineFlow(
  {
    name: 'smartSubtitleGenerationFlow',
    inputSchema: SmartSubtitleGenerationInputSchema,
    outputSchema: SmartSubtitleGenerationOutputSchema,
  },
  async (input) => {
    const {output} = await subtitleGenerationPrompt(input);
    if (!output) {
      throw new Error('Failed to generate subtitles: No output from AI model.');
    }
    return output;
  }
);
