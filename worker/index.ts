import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import { OUTFIT_CATALOG } from '../src/data/catalog';

interface WorkerEnv {
  GEMINI_API_KEY?: string;
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
}

interface StylistRequestBody {
  wearerRole?: string;
  functions?: string[];
  partnerPalette?: string;
  budgetPerOutfit?: string;
  notes?: string;
}

function jsonResponse(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

async function handleStylist(request: Request, env: WorkerEnv): Promise<Response> {
  let body: StylistRequestBody = {};
  try {
    body = (await request.json()) as StylistRequestBody;
  } catch {
    return jsonResponse({ error: 'Invalid JSON request body.' }, 400);
  }

  const wearerRole = (body.wearerRole ?? '').trim();
  const functions = Array.isArray(body.functions)
    ? body.functions.map((f) => String(f).trim()).filter(Boolean)
    : [];
  const partnerPalette = (body.partnerPalette ?? '').trim();
  const budgetPerOutfit = (body.budgetPerOutfit ?? '').trim();
  const notes = (body.notes ?? '').trim();

  if (!wearerRole || functions.length === 0) {
    return jsonResponse(
      { error: 'Please select a wearer role and at least one wedding function.' },
      400
    );
  }

  const apiKey = env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return jsonResponse(
      {
        error:
          'A paid Gemini API key is required for the high-thinking Wedding Stylist (gemini-4-carbon). Configure GEMINI_API_KEY as a Cloudflare Worker secret.',
        code: 'API_KEY_MISSING',
      },
      503
    );
  }

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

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
                    description:
                      'Concise 2-sentence rationale covering color harmony, fabric, and venue lighting.',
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
              description:
                'One practical fitting and pickup scheduling tip for visiting the Amreli store.',
            },
          },
          required: ['headline', 'editorialSummary', 'recommendations', 'fittingTip'],
        },
      },
    });

    const rawText = (response.text ?? '').trim();
    if (!rawText) {
      return jsonResponse({ error: 'The stylist returned an empty response. Please try again.' }, 502);
    }

    const parsed = JSON.parse(rawText);
    return jsonResponse({ plan: parsed }, 200);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unexpected Gemini API error';
    const lower = message.toLowerCase();

    if (
      lower.includes('403') ||
      lower.includes('permission_denied') ||
      lower.includes('api_key_invalid') ||
      lower.includes('400')
    ) {
      return jsonResponse(
        {
          error:
            'Your Gemini API key could not access gemini-4-carbon. Verify your billing-enabled GEMINI_API_KEY Worker secret.',
          code: 'API_KEY_ACCESS',
        },
        403
      );
    }

    if (lower.includes('429') || lower.includes('resource_exhausted')) {
      return jsonResponse(
        {
          error:
            'API quota exceeded for gemini-4-carbon. Upgrade to a billing-enabled API key or retry shortly.',
          code: 'QUOTA_EXCEEDED',
        },
        429
      );
    }

    return jsonResponse(
      { error: `Unable to reach the Wedding Stylist service: ${message}`, code: 'UPSTREAM_ERROR' },
      502
    );
  }
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/health' && request.method === 'GET') {
      return jsonResponse({
        status: 'ok',
        store: 'Tuulsi The Wedding House, Amreli',
        runtime: 'cloudflare-workers',
      });
    }

    if (url.pathname === '/api/stylist' && request.method === 'POST') {
      return handleStylist(request, env);
    }

    if (url.pathname.startsWith('/api/')) {
      return jsonResponse({ error: 'API route not found.' }, 404);
    }

    return env.ASSETS.fetch(request);
  },
};
