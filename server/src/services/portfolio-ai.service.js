
import groq from './ai.service.js';

export const generatePortfolioWithAI = async (resumeData) => {
  if (!resumeData || typeof resumeData !== 'object') {
    throw new Error('Valid resume data is required');
  }

  const completion = await groq.chat.completions.create({
    model: 'openai/gpt-oss-120b',
    temperature: 0.4,
    response_format: { type: 'json_object' },
    messages: [
      {
        role: 'system',
        content: `
You are an expert professional portfolio content writer.

Generate a professional summary using the provided resume data.

Rules:
- Use only information available in the resume.
- Never invent or assume facts.
- Highlight relevant experience, skills, education, and achievements.
- Use clear, professional language.
- Adapt the writing style to the person's profession.
- Do not mention information that is not provided.
- Return valid JSON in this exact structure:

{
  "professional_summary": "Generated summary"
}
        `,
      },
      {
        role: 'user',
        content: JSON.stringify(resumeData),
      },
    ],
  });

  const content = completion.choices[0]?.message?.content;

  if (!content) {
    throw new Error('AI failed to generate portfolio summary');
  }

  try {
    const result = JSON.parse(content);

    if (typeof result.professional_summary !== 'string') {
      throw new Error();
    }

    return {
      professional_summary: result.professional_summary.trim(),
    };
  } catch {
    throw new Error('AI returned an invalid portfolio response');
  }
};
