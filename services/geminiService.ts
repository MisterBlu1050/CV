
import { GoogleGenAI, Type } from "@google/genai";
import { ResumeData, MatchResult } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const getMatchingScore = async (
  resumeText: string,
  jobDescription: string
): Promise<MatchResult> => {
  try {
    const prompt = `You are an expert HR analyst. Analyze the provided resume against the job description.
Return a JSON object with two keys: "score" and "feedback".
- "score": A number from 0 to 100 representing the percentage match.
- "feedback": A concise, one-paragraph analysis in markdown format explaining the candidate's strengths and potential gaps for this specific role.

Resume:
---
${resumeText}
---

Job Description:
---
${jobDescription}
---`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    score: { type: Type.NUMBER, description: 'Matching score from 0 to 100.' },
                    feedback: { type: Type.STRING, description: 'Concise analysis of the resume-job match.' }
                },
                required: ["score", "feedback"]
            },
        },
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText);
    return result;
  } catch (error) {
    console.error("Error getting matching score:", error);
    throw new Error("Failed to analyze the match. Please check the console for details.");
  }
};

export const generateTailoredResume = async (
  originalResume: ResumeData,
  jobDescription: string
): Promise<ResumeData> => {
  try {
    const originalResumeJSON = JSON.stringify(originalResume, null, 2);
    const prompt = `You are an expert career coach and resume writer.
Your task is to revise the provided resume JSON data to better align with the given job description.
- Rephrase bullet points in the 'experience' section to highlight relevant accomplishments.
- You can slightly reorder the experience jobs or bullet points to prioritize the most relevant ones.
- DO NOT add any new jobs, skills, or educational background. Only work with the provided data.
- Ensure the output is a valid JSON object that strictly adheres to the structure of the input resume JSON.

Original Resume JSON:
---
${originalResumeJSON}
---

Job Description:
---
${jobDescription}
---

Return ONLY the revised resume as a single, valid JSON object.`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
             responseMimeType: "application/json",
        },
    });
    
    const jsonText = response.text.trim();
    const tailoredData = JSON.parse(jsonText);

    // Basic validation to ensure the structure is not completely broken
    if (!tailoredData.contact || !tailoredData.experience) {
        throw new Error("Generated resume data has an invalid structure.");
    }

    return tailoredData as ResumeData;
  } catch (error) {
    console.error("Error generating tailored resume:", error);
    throw new Error("Failed to generate the tailored resume. Please check the console for details.");
  }
};
