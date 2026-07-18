import { STADIUM_DATA } from "../data/stadiumData";
import type { StadiumEntry } from "../data/stadiumData";

export interface RetrievalResult {
  answer: string;
  matchedId?: string;
  detectedLang: "en" | "hi" | "es";
  isTranslation: boolean;
  targetLang?: "en" | "hi" | "es";
  originalQuestion?: string;
  originalAnswer?: string;
}

// Simple language detector
export function detectLanguage(text: string): "en" | "hi" | "es" {
  const query = text.toLowerCase();
  
  // Hindi script check (Devanagari characters)
  const hasHindiScript = /[\u0900-\u097F]/.test(text);
  
  // Hinglish keywords check
  const HinglishKeywords = [
    "kahan", "kahaan", "hai", "kab", "kya", "shuru", "madad", "paani", 
    "paas", "chahiye", "shauchalay", "shauchalaya", "toilet", "milenge", 
    "kise", "kahan hai", "kab shuru", "rok", "ban", "bag", "metro", "bus",
    "gate", "seat", "seating", "khaana", "khana", "mileyga", "milega"
  ];
  const hasHinglish = HinglishKeywords.some(keyword => {
    const regex = new RegExp(`\\b${keyword}\\b`, "i");
    return regex.test(query);
  });

  if (hasHindiScript || hasHinglish) {
    return "hi";
  }

  // Spanish keywords check
  const SpanishKeywords = [
    "donde", "dónde", "esta", "está", "puerta", "banos", "baños", "baño", 
    "bano", "bolsa", "mochila", "horario", "comida", "bebida", "gratis", 
    "ayuda", "silla", "ruedas", "silla de ruedas", "metro", "autobus", 
    "autobús", "emergencia", "primeros", "auxilios", "prohibido", "calendario",
    "partido", "juego", "hoy", "puertas", "entrada"
  ];
  const hasSpanish = SpanishKeywords.some(keyword => {
    const regex = new RegExp(`\\b${keyword}\\b`, "i");
    return regex.test(query);
  }) || query.includes("¿") || query.includes("ñ");

  if (hasSpanish) {
    return "es";
  }

  return "en";
}

// Clean and normalize strings for matching
function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[.,\/#!$%^&*;:{}=\-_`~()?¿¡]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Tokenize text into words
function tokenize(text: string): string[] {
  return normalizeText(text).split(" ").filter(w => w.length > 1);
}

// Fallback messages in different languages
const FALLBACKS = {
  en: "I don't have that information right now, please check with a volunteer nearby.",
  hi: "मेरे पास अभी यह जानकारी नहीं है, कृपया पास के किसी स्वयंसेवक (volunteer) से संपर्क करें।",
  es: "No tengo esa información en este momento, por favor consulte con un voluntario cercano."
};

// Search the best matching entry
export function retrieveAnswer(query: string, userType: "fan" | "volunteer"): RetrievalResult {
  const detectedLang = detectLanguage(query);
  const queryTokens = tokenize(query);

  if (queryTokens.length === 0) {
    return {
      answer: FALLBACKS[detectedLang],
      detectedLang,
      isTranslation: false
    };
  }

  // --- Volunteer Translate Mode Check ---
  const isVolunteer = userType === "volunteer";
  const hasTranslateKeyword = /\b(translate|translation|translation of|traducir|traducción|anuvaad|anuvad|translate to|translation to)\b/i.test(query);

  if (isVolunteer && hasTranslateKeyword) {
    // Determine target language from query
    let targetLang: "en" | "hi" | "es" | undefined;
    if (/\b(spanish|espanol|español|es|castellano)\b/i.test(query)) {
      targetLang = "es";
    } else if (/\b(hindi|hi|hin|hinglish)\b/i.test(query)) {
      targetLang = "hi";
    } else if (/\b(english|en|eng)\b/i.test(query)) {
      targetLang = "en";
    }

    // Try to find the topic of translation
    // We clean the query by removing translation triggers and language names to isolate the topic (e.g. "bag policy")
    let topicQuery = query
      .replace(/\b(translate|translation|translation of|traducir|traducción|anuvaad|anuvad)\b/ig, "")
      .replace(/\b(to|into|in)\b/ig, "")
      .replace(/\b(spanish|espanol|español|es|hindi|hi|english|en|eng)\b/ig, "")
      .replace(/\s+/g, " ")
      .trim();

    if (topicQuery.length > 2 && targetLang) {
      // Find the matched entry for the topic query
      const topicResult = findBestMatch(topicQuery);
      const entry = topicResult.match;
      if (entry && entry.variants) {
        const translation = entry.variants[targetLang];
        if (translation) {
          return {
            answer: translation.answer,
            matchedId: entry.id,
            detectedLang,
            isTranslation: true,
            targetLang,
            originalQuestion: entry.variants.en?.question || entry.question,
            originalAnswer: entry.variants.en?.answer || entry.answer
          };
        }
      }
    }
  }

  // Standard retrieval
  const { match, score } = findBestMatch(query);

  // Minimum score threshold
  const SCORE_THRESHOLD = 3;

  if (match && score >= SCORE_THRESHOLD) {
    // If the matched entry has variants, return the one in the detected language
    if (match.variants && match.variants[detectedLang]) {
      return {
        answer: match.variants[detectedLang].answer,
        matchedId: match.id,
        detectedLang,
        isTranslation: false
      };
    }
    // Otherwise fallback to default English answer
    return {
      answer: match.answer,
      matchedId: match.id,
      detectedLang,
      isTranslation: false
    };
  }

  return {
    answer: FALLBACKS[detectedLang],
    detectedLang,
    isTranslation: false
  };
}

// Find best matching entry and its score
function findBestMatch(queryText: string): { match: StadiumEntry | null; score: number } {
  const normalizedQuery = normalizeText(queryText);
  const queryTokens = tokenize(queryText);
  
  let bestMatch: StadiumEntry | null = null;
  let highestScore = 0;

  for (const entry of STADIUM_DATA) {
    let score = 0;

    // 1. Keyword Matches (High Weight)
    for (const keyword of entry.keywords) {
      const normalizedKeyword = normalizeText(keyword);
      // Substring match for keywords
      if (normalizedQuery.includes(normalizedKeyword)) {
        score += normalizedKeyword.split(" ").length * 15;
      } else {
        // Token matches
        const keywordTokens = tokenize(keyword);
        const overlap = queryTokens.filter(t => keywordTokens.includes(t));
        score += overlap.length * 8;
      }
    }

    // 2. Question Text Matches (Medium Weight)
    if (entry.question) {
      const normalizedQuestion = normalizeText(entry.question);
      if (normalizedQuery.includes(normalizedQuestion)) {
        score += 20;
      } else {
        const questionTokens = tokenize(entry.question);
        const overlap = queryTokens.filter(t => questionTokens.includes(t));
        score += overlap.length * 3;
      }
    }

    // 3. Answer Text Matches (Low Weight)
    const answerTokens = tokenize(entry.answer);
    const overlap = queryTokens.filter(t => answerTokens.includes(t));
    score += overlap.length * 0.5;

    // Special exact matching bonus
    if (entry.id.toLowerCase() === normalizedQuery) {
      score += 100;
    }

    // Track highest scoring entry
    if (score > highestScore) {
      highestScore = score;
      bestMatch = entry;
    }
  }

  return { match: bestMatch, score: highestScore };
}
