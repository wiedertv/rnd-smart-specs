// 1. LOAD ENVIRONMENT VARIABLES (Important New Line)
require('dotenv').config(); 

const cds = require('@sap/cds');
const OpenAI = require('openai');

const { SELECT, UPDATE } = cds.ql;

module.exports = async (srv) => {
    const { Specifications } = srv.entities;

    // AI Client Configuration
    const openai = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
        baseURL: 'https://api.groq.com/openai/v1' 
    });

    srv.on('generateInsight', async (req) => {
        const { specID } = req.data;

        // Security validation
        if (!process.env.OPENAI_API_KEY) {
            return req.error(500, "SERVER ERROR: No AI API Key configured.");
        }

        const spec = await SELECT.one.from(Specifications).where({ ID: specID });
        if (!spec) return req.error(404, `Spec ${specID} not found`);

        try {
            console.log(`🧠 Sending spec ${spec.projectCode} to AI...`);
            
            const completion = await openai.chat.completions.create({
                messages: [
                    {
                        role: "system",
                        content: `You are an expert Industrial R&D Engineer. 
                                  Analyze the technical specification provided.
                                  Output strictly valid JSON.`
                    },
                    {
                        role: "user",
                        content: `Analyze this material spec: "${spec.description}".
                                  Return a JSON object with:
                                  - "summary": A concise technical summary (max 20 words).
                                  - "riskScore": Integer 0-100 (100 is high risk).
                                  - "category": Classify it (e.g., "Thermal", "Mechanical", "Chemical").
                                  - "suggestions": One technical improvement suggestion.`
                    }
                ],
                model: "openai/gpt-oss-120b", 
                response_format: { type: "json_object" } 
            });

            const aiContent = JSON.parse(completion.choices[0].message.content);

            console.log("📝 AI Response:", aiContent);

            // Explicit flattened columns update
            await UPDATE(Specifications, specID).with({
                analysis_summary: aiContent.summary,
                analysis_riskScore: parseInt(aiContent.riskScore) || 0, 
                analysis_category: aiContent.category,
                analysis_suggestions: aiContent.suggestions,
                
                status: 'COMPLETED'
            });

            console.log("✅ DB Updated via Flattened Columns.");
            
            // Build return object manually for a clean API response
            return {
                summary: aiContent.summary,
                riskScore: aiContent.riskScore,
                category: aiContent.category,
                suggestions: aiContent.suggestions
            };

        } catch (error) {
            console.error("AI Error:", error);
            await UPDATE(Specifications).set({ status: 'FAILED' }).where({ ID: specID });
            return req.error(502, "AI Service Failed: " + error.message);
        }
    });
};