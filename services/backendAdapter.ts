
import { getUserProfile, getProjects, saveCoverLetter } from "./firebase";
import { GeminiProvider, LLMProvider } from "./aiProvider";
import { GenerateLetterRequest, UserProfile, Project } from "../types";

class BackendAdapter {
  private provider: LLMProvider;

  constructor() {
    // Strategy pattern: Switch between Gemini, OpenAI etc here.
    this.provider = new GeminiProvider();
  }

  async generateAndSave(uid: string, request: GenerateLetterRequest, apiKey?: string) {
    const profile = await getUserProfile(uid);
    const projects = await getProjects(uid);

    if (!profile) throw new Error("Please complete your profile first.");
    if (projects.length === 0) throw new Error("Please add at least one project to your portfolio.");

    const generatedText = await this.provider.generateCoverLetter(profile, projects, request, apiKey);

    // Extract a mock title from JD for the history record
    const jobTitle = request.jobDescription.split('\n')[0].substring(0, 40) + "...";

    const letterId = await saveCoverLetter(uid, {
      jobDescription: request.jobDescription,
      generatedText,
      tone: request.tone,
      length: request.length,
      platform: request.platform,
      selectedProjectIds: [] as string[], // Explicitly typed to avoid inferred undefined[]
      isSaved: true,
      isSubmitted: false,
      jobTitle
    });

    return { generatedText, letterId };
  }
}

export const backendApi = new BackendAdapter();
