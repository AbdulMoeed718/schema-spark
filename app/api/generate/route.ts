import { GoogleGenAI } from '@google/genai';
import { NextResponse } from 'next/server';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    const systemPrompt = `You are an expert MERN stack database architect.
    Convert the user's application description into an interactive Entity-Relationship diagram JSON.
    
    You must output ONLY valid JSON without markdown fences.
    
    Strict JSON Structure:
    {
      "nodes": [
        {
          "id": "1",
          "type": "tableNode",
          "position": { "x": 0, "y": 0 },
          "data": {
            "label": "Users",
            "fields": [
              { "name": "_id", "type": "ObjectId", "isPrimary": true },
              { "name": "email", "type": "String" },
              { "name": "role", "type": "String" }
            ]
          }
        }
      ],
      "edges": [
        { "id": "e1-2", "source": "1", "target": "2", "label": "1:N", "animated": true }
      ]
    }

    Position each node with generous spacing (e.g. increments of 320 for X and 260 for Y) so they do not overlap.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        temperature: 0,
      }
    });

    const jsonString = response.text || '';
    const jsonMatch = jsonString.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("No valid JSON returned");
    }

    return NextResponse.json(JSON.parse(jsonMatch[0]));
  } catch (error) {
    console.error("AI Generation Error:", error);
    return NextResponse.json(
      { error: "Failed to generate schema. Please try again." },
      { status: 500 }
    );
  }
}