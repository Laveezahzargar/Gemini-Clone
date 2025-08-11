import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY is not defined");
}
// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenerativeAI(API_KEY);

async function main(prompt) {
  const model = ai.getGenerativeModel({model:"gemini-2.5-flash"});
  const response = await model.generateContent({
    contents: prompt,
  });
  console.log(response.text);
  return response.text();
}

export default main;



// import {
//   GoogleGenerativeAI,
//   HarmCategory,
//   HarmBlockThreshold,
// } from "@google/generative-ai"

// const MODEL_NAME = "gemini-1.0-pro";
// const API_KEY = "AIzaSyCgbDzk5iBJDMK-dcNvyM7k9wsAihZctc";

// async function runChat(prompt) {
//   const genAI = new GoogleGenerativeAI(API_KEY);
//   const model = genAI.getGenerativeModel({ model: MODEL_NAME });

//   const generationConfig = {
//     temperature: 0.9,
//     topK: 1,
//     topP: 1,
//     maxOutputTokens: 2048,
//   };

//   const safetySettings = [
//     {
//       category: HarmCategory.HARM_CATEGORY_HARASSMENT,
//       threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
//     },
//     {
//       category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
//       threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
//     },
//     {
//       category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
//       threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
//     },
//     {
//       category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
//       threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
//     }
//   ];
//   const chat = model.startChat({
//     generationConfig,
//     safetySettings,
//     history: []
//   });

//   const result = await chat.sendMessage(prompt);
//   const response = result.response;
//   console.log(response.text());

// }
// export default runChat();





//MUNIZA API_KEY=AIzaSyDi3aNE5g9Tv6s3kgurUawT1A7jRyKzXhA

// laveezah's Api_Key = AIzaSyDGvJREqu71lIwKQFp96JaaIS4uMtmYpLA



// import { GoogleGenAI } from "@google/genai";

// const ai = new GoogleGenAI({});
// const API_KEY = process.env.REACT_APP_GEMINI_API_KEY;
// console.log(API_KEY);
// async function main() {
//   const response = await ai.models.generateContent({
//     model: "gemini-2.5-flash",
//     contents: "Explain how AI works in a few words",
//     config: {
//       thinkingConfig: {
//         thinkingBudget: 0, // Disables thinking
//       },
//     }
//   });
//   console.log(response.text);
// }

// export default  main();