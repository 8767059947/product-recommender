// src/services/aiService.js
import axios from "axios";
import { products } from "../products";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${API_KEY}`;

export async function getRecommendedProducts(userInput) {
  const prompt = `
    Based on this list of products: ${JSON.stringify(products)}.
    The user wants: "${userInput}".
    Return a clean JSON array of product IDs that match the user's request. 
    For example: [1, 8, 9].
    If no products match, return [].
    Do not include text, explanations, or markdown formatting.
  `;

  const requestBody = {
    contents: [{ parts: [{ text: prompt }] }],
  };

  try {
    const response = await axios.post(API_URL, requestBody);
    let responseText = response.data.candidates[0].content.parts[0].text;

    // Clean response
    responseText = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
    const recommendedIds = JSON.parse(responseText);

    // Filter matching products
    if (Array.isArray(recommendedIds) && recommendedIds.length > 0) {
      return products.filter((p) => recommendedIds.includes(p.id));
    } else {
      return [];
    }
  } catch (error) {
    console.error("AI API Error:", error);
    throw new Error("Failed to get recommendations.");
  }
}
