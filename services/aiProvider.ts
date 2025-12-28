
import { GoogleGenAI } from "@google/genai";
import { UserProfile, Project, GenerateLetterRequest } from "../types";

export interface LLMProvider {
  generateCoverLetter(
    profile: UserProfile,
    projects: Project[],
    request: GenerateLetterRequest,
    apiKey?: string
  ): Promise<string>;
}

export class GeminiProvider implements LLMProvider {
  async generateCoverLetter(
    profile: UserProfile,
    projects: Project[],
    request: GenerateLetterRequest,
    apiKey?: string
  ): Promise<string> {
    const { jobDescription, tone, length, platform } = request;

    const projectsPrompt = projects.map(p => `
      - Project: ${p.projectName}
      - Tech Stack: ${p.techStack.join(', ')}
      - Role: ${p.role}
      - Impact: ${p.results}
      - Description: ${p.description}
    `).join('\n');

    const prompt = `
      As an expert freelance consultant, write a compelling, personalized cover letter.
      
      CONTEXT:
      Platform: ${platform}
      Tone: ${tone}
      Length: ${length} (short: ~200 words, medium: ~400 words)

      FREELANCER PROFILE:
      Name: ${profile.name}
      Role: ${profile.title}
      Skills: ${profile.skills.join(', ')}
      Summary: ${profile.experienceSummary}

      FREELANCER PORTFOLIO PROJECTS:
      ${projectsPrompt}

      JOB DESCRIPTION:
      """
      ${jobDescription}
      """

      STRICT INSTRUCTIONS:
      1. Analyze the Job Description to identify the most critical 3 requirements.
      2. Select exactly the 2 most relevant projects from the Freelancer's portfolio.
      3. Reference these projects by name and explicitly link their results/impact to the client's needs.
      4. Adjust the tone carefully. ${tone === 'confident' ? 'Sound authoritative and decisive.' : tone === 'friendly' ? 'Sound approachable and enthusiastic.' : 'Sound polished and professional.'}
      5. Include a call to action tailored to ${platform}.
      6. Do not use placeholders like "[Your Name]". Use the profile data provided.
      7. Output ONLY the cover letter text.
    `;

    try {
      // Use provided key, or env key, or fallback to Firebase Project Key
      const key = apiKey || process.env.NEXT_PUBLIC_GEMINI_API_KEY || process.env.API_KEY || "AIzaSyCKSz75KdmbfKav2M_432TY_qDnIFRQr8I";
      if (!key) throw new Error("Missing Gemini API Key. Please provide one.");

      const ai = new GoogleGenAI({ apiKey: key });
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: prompt,
        config: {
          temperature: 0.8,
        }
      });

      return response.text || "I was unable to generate a response. Please try again.";
    } catch (error: any) {
      console.error("Gemini Error:", error);

      // If the request fails with "Requested entity was not found", 
      // prompt the user to select a key again via the system dialog.
      if (error.message?.includes("Requested entity was not found") && typeof window !== 'undefined' && (window as any).aistudio) {
        await (window as any).aistudio.openSelectKey();
        throw new Error("Session expired or API key invalid. Please re-select your key in the prompt and try again.");
      }

      throw new Error(error.message || "AI provider failed. Ensure your API key is valid.");
    }
  }
}
