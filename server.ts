import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import { OUTFIT_CATALOG } from './src/data/catalog.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

function createGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

interface StylistRequestBody {
  wearerRole?: string;
  functions?: string[];
  partnerPalette?: string;
  budgetPerOutfit?: string;
  notes?: string;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', store: 'Tuulsi The Wedding House, Amreli' });
  });

  app.post('/api/stylist', async (req, res) => {
    const body = (req.body ?? {}) as StylistRequestBody;
    const wearerRole = (body.wearerRole ?? '').trim();
    const functions = Array.isArray(body.functions)
      ? body.functions.map((f) => String(f).trim()).filter(Boolean)
      : [];
    const partnerPalette = (body.partnerPalette ?? '').trim();
    const budgetPerOutfit = (body.budgetPerOutfit ?? '').trim();
    const notes = (body.notes ?? '').trim();

    if (!wearerRole || functions.length === 0) {
      res.status(400).json({
        error: 'Please select a wearer role and at least one wedding function.',
      });
      return;
    }

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'A paid Gemini API key is required for the high-thinking Wedding Stylist (gemini-4-carbon). Please select or verify your API key in Settings > Secrets.',
        code: 'API_KEY_MISSING',
      });
      return;
    }

    const catalogSummary = OUTFIT_CATALOG.map((item) => ({
      id: item.id,
      code: item.code,
      name: item.name,
      category: item.category,
      audience: item.audience,
      rentalPrice3Day: item.rentalPrice3Day,
      colorTone: item.colorTone,
      fabric: item.fabric,
      occasions: item.occasions,
      accessoryKitLabel: item.accessoryKitLabel,
    }));

    const userPrompt = [
      `Client Brief for Tuulsi The Wedding House (Amreli, Gujarat):`,
      `- Wearer Role: ${wearerRole}`,
      `- Wedding Functions: ${functions.join(', ')}`,
      `- Bride / Family Color Palette: ${partnerPalette || 'Not specified — suggest harmonious Gujarati wedding pairings'}`,
      `- Rental Budget Preference: ${budgetPerOutfit || 'Flexible across catalog'}`,
      `- Additional Notes: ${notes || 'None'}`,
      ``,
      `Available Tuulsi Rental Catalog (you MUST pick outfitId strictly from this list):`,
      JSON.stringify(catalogSummary, null, 2),
      ``,
      `Create a cohesive, deeply considered styling plan covering each requested function. Match outfits from the catalog above, explain color harmony with the bride/family palette and lighting (day vs evening), recommend specific safa/stole/brooch/footwear pairings, and give a practical Amreli fitting timeline.`,
    ].join('\n');

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-carbon',
        contents: userPrompt,
        config: {
          systemInstruction:
            'You are the Senior Head Stylist at Tuulsi The Wedding House in Amreli, Gujarat — an upscale men and kids wedding outfit rental boutique. Provide refined, culturally grounded Gujarati & Indian wedding styling advice in concise editorial prose. Always map every recommended look to an exact outfitId from the provided Tuulsi catalog. Never invent nonexistent SKUs. Keep advice practical, respectful of budget, and tailored to climate, ceremony timing, and photography.',
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.HIGH,
          },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              headline: {
                type: Type.STRING,
                description: 'A refined 5-10 word editorial title for this wedding wardrobe plan.',
              },
              editorialSummary: {
                type: Type.STRING,
                description: 'Two crisp sentences summarizing the color story and styling direction.',
              },
              recommendations: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    functionName: { type: Type.STRING },
                    outfitId: {
                      type: Type.STRING,
                      description: 'Exact id from the provided catalog, e.g. twh-001.',
                    },
                    whyItWorks: {
                      type: Type.STRING,
                      description: 'Concise 2-sentence rationale covering color harmony, fabric, and venue lighting.',
                    },
                    accessoryStyling: {
                      type: Type.STRING,
                      description: 'Specific safa, stole, mala, brooch, and footwear advice.',
                    },
                  },
                  required: ['functionName', 'outfitId', 'whyItWorks', 'accessoryStyling'],
                },
              },
              fittingTip: {
                type: Type.STRING,
                description: 'One practical fitting and pickup scheduling tip for visiting the Amreli store.',
              },
            },
            required: ['headline', 'editorialSummary', 'recommendations', 'fittingTip'],
          },
        },
      });

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        res.status(502).json({
          error: 'The stylist returned an empty response. Please try again.',
        });
        return;
      }

      const parsed = JSON.parse(rawText);
      res.json({ plan: parsed });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unexpected Gemini API error';
      const lower = message.toLowerCase();

      if (lower.includes('403') || lower.includes('permission_denied') || lower.includes('api_key_invalid') || lower.includes('400')) {
        res.status(403).json({
          error:
            'Your Gemini API key could not access gemini-4-carbon. Please check or select a billing-enabled API key in Settings > Secrets.',
          code: 'API_KEY_ACCESS',
        });
        return;
      }

      if (lower.includes('429') || lower.includes('resource_exhausted')) {
        res.status(429).json({
          error:
            'API quota exceeded for gemini-4-carbon. Please upgrade to a billing-enabled API key in Settings > Secrets or retry shortly.',
          code: 'QUOTA_EXCEEDED',
        });
        return;
      }

      res.status(502).json({
        error: `Unable to reach the Wedding Stylist service: ${message}`,
        code: 'UPSTREAM_ERROR',
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Tuulsi The Wedding House server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
