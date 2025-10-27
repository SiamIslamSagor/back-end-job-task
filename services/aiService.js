import { GoogleGenAI } from '@google/genai';
import { aiConfig } from '../config/index.js';

// Initialize Gemini AI
const genAI = new GoogleGenAI(aiConfig.geminiApiKey);

/**
 * Analyzes user text against the original image description
 * @param {string} userText - The text written by the user
 * @param {string} originalDescription - The original description from JSON data
 * @returns {Object} Analysis result with score, feedback, and improvements
 */
async function analyzeText(userText, originalDescription) {
  try {
    const prompt = `
You are an English proficiency assessment AI. Your task is to evaluate how well a user's description matches an original image description.

ORIGINAL DESCRIPTION: "${originalDescription}"

USER'S DESCRIPTION: "${userText}"

Please analyze the user's description and provide:
1. A score from 0-100 based on:
   - Accuracy of content (how well it matches the original)
   - Grammar and sentence structure
   - Vocabulary usage and word choice
   - Clarity and coherence
   - Completeness of description

2. Detailed feedback explaining the score
3. Specific improvement suggestions if the score is not 100

Respond in the following JSON format:
{
  "score": [number between 0-100],
  "feedback": "[detailed explanation of the score and what was done well/poorly]",
  "improvements": ["suggestion 1", "suggestion 2", "suggestion 3"]
}

Be encouraging but constructive in your feedback. Focus on helping the user improve their English writing skills.
`;

    const result = await genAI.models.generateContent({
      model: aiConfig.model,
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        maxOutputTokens: aiConfig.maxTokens,
        temperature: aiConfig.temperature
      }
    });
    
    const text = result.candidates[0].content.parts[0].text;

    // Parse the JSON response
    try {
      // Clean the response text - remove markdown code blocks if present
      let cleanText = text.trim();
      
      // Remove markdown code blocks
      if (cleanText.startsWith('```json')) {
        cleanText = cleanText.replace(/^```json\s*/, '').replace(/\s*```$/, '');
      } else if (cleanText.startsWith('```')) {
        cleanText = cleanText.replace(/^```\s*/, '').replace(/\s*```$/, '');
      }
      
      // Try to extract JSON from the response if it's not pure JSON
      const jsonMatch = cleanText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        cleanText = jsonMatch[0];
      }
      
      console.log('Cleaned response for parsing:', cleanText);
      const analysis = JSON.parse(cleanText);
      
      // Validate the response structure
      if (typeof analysis.score !== 'number' || analysis.score < 0 || analysis.score > 100) {
        throw new Error('Invalid score format');
      }
      
      if (!analysis.feedback || !Array.isArray(analysis.improvements)) {
        throw new Error('Invalid response structure');
      }

      return analysis;
    } catch (parseError) {
      console.error('Error parsing AI response:', parseError);
      console.error('Raw response:', text);
      
      // Fallback response if JSON parsing fails
      return {
        score: 50,
        feedback: "Unable to parse AI response. Please try again.",
        improvements: ["Try rephrasing your description", "Check for grammar errors", "Ensure your description is complete"]
      };
    }

  } catch (error) {
    console.error('Error in AI analysis:', error);
    
    // Fallback response for API errors
    return {
      score: 0,
      feedback: "AI analysis service is currently unavailable. Please try again later.",
      improvements: ["Check your internet connection", "Try again in a few moments", "Contact support if the issue persists"]
    };
  }
}

export {
  analyzeText
};
