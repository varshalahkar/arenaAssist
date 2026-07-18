export interface StadiumEntry {
  id: string;
  category: string;
  question?: string;
  answer: string;
  keywords: string[];
  variants?: {
    en: { question?: string; answer: string };
    hi: { question?: string; answer: string };
    es: { question?: string; answer: string };
  };
}

export const STADIUM_DATA: StadiumEntry[] = [
  // --- FAQs ---
  {
    id: "FAQ01",
    category: "navigation",
    question: "Where is Gate 12 located?",
    answer: "Gate 12 is located on the East side of the stadium, near Parking Lot B. It is the closest gate for fans arriving by rideshare or taxi.",
    keywords: ["gate 12", "gate twelve", "puerta 12", "puerta doce", "gate 12 kahan hai", "location of gate 12", "find gate 12"],
    variants: {
      en: {
        question: "Where is Gate 12 located?",
        answer: "Gate 12 is located on the East side of the stadium, near Parking Lot B. It is the closest gate for fans arriving by rideshare or taxi."
      },
      hi: {
        question: "गेट 12 कहाँ स्थित है?",
        answer: "गेट 12 स्टेडियम के पूर्वी (East) हिस्से में पार्किंग लॉट B के पास स्थित है। राइडशेयर या टैक्सी से आने वाले प्रशंसकों के लिए यह सबसे पास का गेट है।"
      },
      es: {
        question: "¿Dónde está la Puerta 12?",
        answer: "La Puerta 12 está ubicada en el lado este del estadio, cerca del Estacionamiento B. Es la puerta más cercana para los aficionados que llegan en taxi o servicios de viaje compartido."
      }
    }
  },
  {
    id: "FAQ02",
    category: "navigation",
    question: "Where is the nearest washroom to Gate 12?",
    answer: "The nearest washroom to Gate 12 is on the Ground Floor, next to Food Court 3, approximately 50 meters to the left after entry.",
    keywords: ["washroom gate 12", "restroom gate 12", "toilet gate 12", "toilet near gate 12", "washroom near gate 12", "shauchalay", "bano puerta 12", "baño puerta 12"],
    variants: {
      en: {
        question: "Where is the nearest washroom to Gate 12?",
        answer: "The nearest washroom to Gate 12 is on the Ground Floor, next to Food Court 3, approximately 50 meters to the left after entry."
      },
      hi: {
        question: "गेट 12 के पास निकटतम शौचालय कहाँ है?",
        answer: "गेट 12 के सबसे पास का वॉशरूम (शौचालय) ग्राउंड फ्लोर पर फूड कोर्ट 3 के बगल में है, जो प्रवेश के बाद बाईं ओर लगभग 50 मीटर की दूरी पर है।"
      },
      es: {
        question: "¿Dónde está el baño más cercano a la Puerta 12?",
        answer: "El baño más cercano a la Puerta 12 está en la Planta Baja, al lado del Patio de Comidas 3, aproximadamente a 50 metros a la izquierda después de entrar."
      }
    }
  },
  {
    id: "FAQ03",
    category: "navigation",
    question: "Where is Gate 5 located?",
    answer: "Gate 5 is located on the West side of the stadium, closest to the Metro/Subway station entrance.",
    keywords: ["gate 5", "gate five", "puerta 5", "puerta cinco", "west side", "closest to metro"]
  },
  {
    id: "FAQ04",
    category: "navigation",
    question: "How do I find my seat in Section 214?",
    answer: "Section 214 is on the Upper Level (Level 3). Take the escalator near Gate 8, turn right, and follow signs for Sections 210–220.",
    keywords: ["section 214", "seat section 214", "find seat", "level 3", "upper level", "seccion 214"]
  },
  {
    id: "FAQ05",
    category: "navigation",
    question: "Where can I get food near Gate 8?",
    answer: "Food Court 2 is located near Gate 8, offering local cuisine, vegetarian options, and international snacks.",
    keywords: ["food gate 8", "food court 2", "eat gate 8", "vegetarian gate 8", "comida puerta 8"]
  },
  {
    id: "FAQ06",
    category: "navigation",
    question: "Is there a family/kids restroom available?",
    answer: "Yes, family restrooms with baby-changing stations are available near Gate 5, Gate 12, and Gate 20 on the Ground Floor.",
    keywords: ["family restroom", "kids restroom", "baby changing", "family washroom", "children toilet", "bano familiar", "baño familiar"]
  },
  {
    id: "FAQ07",
    category: "navigation",
    question: "Where is the nearest ATM or currency exchange?",
    answer: "ATMs are available near Gate 3, Gate 12, and the Main Concourse. Currency exchange kiosks are located near Gate 1 (Main Entrance).",
    keywords: ["atm", "currency exchange", "cash", "money", "cajero", "cambio de divisa"]
  },
  {
    id: "FAQ08",
    category: "navigation",
    question: "Where is the Lost & Found or Guest Services desk?",
    answer: "Guest Services and Lost & Found are located at the Main Concourse, directly behind Gate 1.",
    keywords: ["lost and found", "lost found", "guest services", "lost item", "found item", "objetos perdidos", "servicio al huesped", "guma hua", "khoya paya"],
    variants: {
      en: {
        question: "Where is the Lost & Found or Guest Services desk?",
        answer: "Guest Services and Lost & Found are located at the Main Concourse, directly behind Gate 1."
      },
      hi: {
        question: "खोया-पाया (Lost & Found) या अतिथि सेवा डेस्क कहाँ है?",
        answer: "अतिथि सेवा (Guest Services) और खोया-पाया (Lost & Found) डेस्क मुख्य कॉनकोर्स पर, सीधे गेट 1 के पीछे स्थित हैं।"
      },
      es: {
        question: "¿Dónde está la oficina de Objetos Perdidos o de Servicios al Huésped?",
        answer: "Servicios al Huésped y Objetos Perdidos se encuentran en el Concourse Principal, directamente detrás de la Puerta 1."
      }
    }
  },
  {
    id: "FAQ09",
    category: "schedule",
    question: "What time do the gates open before a match?",
    answer: "Gates open 2 hours before kickoff. For a 7:00 PM match, gates open at 5:00 PM.",
    keywords: ["gate open", "gates open", "opening time", "stadium open", "puertas abren", "gate kab khulega"],
    variants: {
      en: {
        question: "What time do the gates open before a match?",
        answer: "Gates open 2 hours before kickoff. For a 7:00 PM match, gates open at 5:00 PM."
      },
      hi: {
        question: "मैच से पहले गेट किस समय खुलते हैं?",
        answer: "गेट किकऑफ़ से 2 घंटे पहले खुलते हैं। शाम 7:00 बजे के मैच के लिए गेट शाम 5:00 बजे खुलेंगे।"
      },
      es: {
        question: "¿A qué hora abren las puertas antes de un partido?",
        answer: "Las puertas abren 2 horas antes del saque inicial. Para un partido a las 7:00 PM, las puertas abren a las 5:00 PM."
      }
    }
  },
  {
    id: "FAQ10",
    category: "schedule",
    question: "What time does today's match start?",
    answer: "Today's match kicks off at 7:00 PM local time. Fans are advised to arrive at least 90 minutes early.",
    keywords: ["match start", "kickoff", "match time", "game start", "comienzo partido", "match kab shuru hoga", "match start time"],
    variants: {
      en: {
        question: "What time does today's match start?",
        answer: "Today's match kicks off at 7:00 PM local time. Fans are advised to arrive at least 90 minutes early."
      },
      hi: {
        question: "आज का मैच किस समय शुरू होगा?",
        answer: "आज का मैच स्थानीय समयानुसार शाम 7:00 बजे शुरू होगा। प्रशंसकों को सलाह दी जाती है कि वे कम से कम 90 मिनट पहले पहुंचें।"
      },
      es: {
        question: "¿A qué hora empieza el partido de hoy?",
        answer: "El partido de hoy comienza a las 7:00 PM hora local. Se recomienda a los aficionados llegar al menos 90 minutos antes."
      }
    }
  },
  {
    id: "FAQ11",
    category: "schedule",
    question: "Is there a halftime break and how long is it?",
    answer: "Yes, halftime lasts 15 minutes, occurring after the first 45 minutes of play.",
    keywords: ["halftime", "half time", "break", "entretiempo", "halftime break"]
  },
  {
    id: "FAQ12",
    category: "schedule",
    question: "Where can I check the full tournament schedule?",
    answer: "The full match schedule is available on the official FIFA World Cup 2026 app and website, and on digital screens near every gate.",
    keywords: ["full schedule", "tournament schedule", "match list", "calendario de partidos"]
  },
  {
    id: "FAQ13",
    category: "transportation",
    question: "How do I get to the stadium by public transport?",
    answer: "The stadium is served by the Metro Blue Line, with the nearest station 5 minutes' walk from Gate 5. Shuttle buses also run from downtown every 15 minutes on match days.",
    keywords: ["public transport", "metro", "bus", "subway", "shuttle", "metro blue line", "transporte publico", "metro kahan hai", "bus kahan hai"],
    variants: {
      en: {
        question: "How do I get to the stadium by public transport?",
        answer: "The stadium is served by the Metro Blue Line, with the nearest station 5 minutes' walk from Gate 5. Shuttle buses also run from downtown every 15 minutes on match days."
      },
      hi: {
        question: "सार्वजनिक परिवहन द्वारा मैं स्टेडियम कैसे पहुँचूँ?",
        answer: "स्टेडियम मेट्रो ब्लू लाइन द्वारा सेवा प्रदान करता है, जिसका निकटतम स्टेशन गेट 5 से 5 मिनट की पैदल दूरी पर है। मैच के दिनों में हर 15 मिनट में डाउनटाउन से शटल बसें भी चलती हैं।"
      },
      es: {
        question: "¿Cómo llego al estadio en transporte público?",
        answer: "El estadio cuenta con el servicio de la Línea Azul del Metro, con la estación más cercana a 5 minutos a pie de la Puerta 5. Los autobuses de enlace también pasan desde el centro cada 15 minutos en los días de partido."
      }
    }
  },
  {
    id: "FAQ14",
    category: "transportation",
    question: "Where is the parking area located?",
    answer: "Parking Lot A (general parking) is on the North side; Parking Lot B (accessible/reserved parking) is on the East side near Gate 12.",
    keywords: ["parking", "parking lot", "estacionamiento", "lot a", "lot b"]
  },
  {
    id: "FAQ15",
    category: "transportation",
    question: "Is rideshare (Uber/Lyft) pickup available?",
    answer: "Yes, a dedicated Rideshare Pickup/Drop-off zone is located near Gate 12 East, clearly marked with signage.",
    keywords: ["rideshare", "uber", "lyft", "taxi", "pickup", "dropoff", "viaje compartido", "rideshare zone", "uber zone"],
    variants: {
      en: {
        question: "Is rideshare (Uber/Lyft) pickup available?",
        answer: "Yes, a dedicated Rideshare Pickup/Drop-off zone is located near Gate 12 East, clearly marked with signage."
      },
      hi: {
        question: "क्या राइडशेयर (Uber/Lyft) पिकअप उपलब्ध है?",
        answer: "हाँ, एक समर्पित राइडशेयर (Rideshare) पिकअप/ड्रॉप-ऑफ ज़ोन गेट 12 ईस्ट के पास स्थित है, जिसे स्पष्ट रूप से संकेतों द्वारा चिह्नित किया गया है।"
      },
      es: {
        question: "¿Está disponible la recogida de viajes compartidos (Uber/Lyft)?",
        answer: "Sí, una zona dedicada de recogida/devolución de viajes compartidos (Rideshare) se encuentra cerca de la Puerta 12 Este, claramente marcada con señalización."
      }
    }
  },
  {
    id: "FAQ16",
    category: "transportation",
    question: "How early should I leave after the match to avoid traffic?",
    answer: "Shuttle buses and metro trains run for 2 hours after the match ends. Fans are advised to check live transit updates via the stadium app.",
    keywords: ["avoid traffic", "leave after match", "metro runs", "shuttle after match"]
  },
  {
    id: "FAQ17",
    category: "rules",
    question: "What is the bag policy at the stadium?",
    answer: "Bags larger than 12 x 12 x 6 inches are not allowed inside the stadium. Clear bags up to this size are recommended for faster security checks.",
    keywords: ["bag policy", "bag size", "clear bag", "backpack", "purse", "handbag", "politica de bolsos", "bag policy kya hai", "bag size limit"],
    variants: {
      en: {
        question: "What is the bag policy at the stadium?",
        answer: "Bags larger than 12 x 12 x 6 inches are not allowed inside the stadium. Clear bags up to this size are recommended for faster security checks."
      },
      hi: {
        question: "स्टेडियम में बैग नीति क्या है?",
        answer: "12 x 12 x 6 इंच से बड़े बैग स्टेडियम के अंदर ले जाने की अनुमति नहीं है। सुरक्षा जांच को तेज़ करने के लिए इस आकार तक के पारदर्शी (clear) बैग की सलाह दी जाती है।"
      },
      es: {
        question: "¿Cuál es la política de bolsos en el estadio?",
        answer: "No se permiten bolsos de tamaño superior a 12 x 12 x 6 pulgadas dentro del estadio. Se recomiendan bolsos transparentes de hasta este tamaño para controles de seguridad más rápidos."
      }
    }
  },
  {
    id: "FAQ18",
    category: "rules",
    question: "Can I bring outside food or drinks?",
    answer: "Outside food and beverages are not permitted, except sealed baby food and medically necessary items with prior approval at Guest Services.",
    keywords: ["outside food", "outside drinks", "water bottle", "beverage", "comida externa", "food policy", "paani allowed hai", "water allowed"],
    variants: {
      en: {
        question: "Can I bring outside food or drinks?",
        answer: "Outside food and beverages are not permitted, except sealed baby food and medically necessary items with prior approval at Guest Services."
      },
      hi: {
        question: "क्या मैं बाहर का खाना या पेय ला सकता हूँ?",
        answer: "बाहर के भोजन और पेय पदार्थों की अनुमति नहीं है, सिवाय सीलबंद बेबी फ़ूड और अतिथि सेवाओं (Guest Services) पर पूर्व स्वीकृति के साथ चिकित्सकीय रूप से आवश्यक वस्तुओं के।"
      },
      es: {
        question: "¿Puedo traer comida o bebidas del exterior?",
        answer: "No se permiten alimentos ni bebidas externas, excepto comida para bebés sellada y artículos médicamente necesarios con aprobación previa en Servicios al Huésped."
      }
    }
  },
  {
    id: "FAQ19",
    category: "rules",
    question: "Are cameras or professional recording equipment allowed?",
    answer: "Personal cameras and phones are allowed. Professional cameras with detachable lenses, tripods, or recording equipment require official media accreditation.",
    keywords: ["camera", "recording", "tripod", "camara", "professional camera"]
  },
  {
    id: "FAQ20",
    category: "rules",
    question: "What items are strictly prohibited?",
    answer: "Weapons, fireworks, laser pointers, drones, glass containers, and large flags/banners on poles are strictly prohibited inside the stadium.",
    keywords: ["prohibited items", "weapons", "fireworks", "laser", "drones", "articulos prohibidos", "forbidden items", "kya banned hai", "prohibited"],
    variants: {
      en: {
        question: "What items are strictly prohibited?",
        answer: "Weapons, fireworks, laser pointers, drones, glass containers, and large flags/banners on poles are strictly prohibited inside the stadium."
      },
      hi: {
        question: "कौन सी चीजें पूरी तरह से प्रतिबंधित हैं?",
        answer: "हथियार, आतिशबाजी, लेजर पॉइंटर, ड्रोन, कांच के कंटेनर और डंडे पर बड़े झंडे/बैनर स्टेडियम के अंदर पूरी तरह से प्रतिबंधित हैं।"
      },
      es: {
        question: "¿Qué artículos están estrictamente prohibidos?",
        answer: "Armas, fuegos artificiales, punteros láser, drones, recipientes de vidrio y banderas/pancartas grandes con astas están estrictamente prohibidos dentro del estadio."
      }
    }
  },
  {
    id: "FAQ21",
    category: "rules",
    question: "Is smoking or vaping allowed inside the stadium?",
    answer: "No, the stadium is a smoke-free venue. Designated smoking areas are available outside the main gates only.",
    keywords: ["smoking", "vaping", "smoke", "vape", "fumar", "cigarette"]
  },
  {
    id: "FAQ22",
    category: "accessibility",
    question: "Where is the wheelchair-accessible entrance?",
    answer: "Wheelchair-accessible entry is available at Gate 5 and Gate 8, both equipped with ramps and dedicated staff assistance.",
    keywords: ["wheelchair entrance", "wheelchair-accessible", "accessible entrance", "entrada accesible", "wheelchair entrance kahan hai", "ramp entrance"],
    variants: {
      en: {
        question: "Where is the wheelchair-accessible entrance?",
        answer: "Wheelchair-accessible entry is available at Gate 5 and Gate 8, both equipped with ramps and dedicated staff assistance."
      },
      hi: {
        question: "व्हीलचेयर-सुलभ प्रवेश द्वार कहाँ है?",
        answer: "व्हीलचेयर-सुलभ प्रवेश गेट 5 और गेट 8 पर उपलब्ध है, दोनों रैंप और समर्पित कर्मचारी सहायता से लैस हैं।"
      },
      es: {
        question: "¿Dónde está la entrada accesible para personas en silla de ruedas?",
        answer: "El acceso para sillas de ruedas está disponible en la Puerta 5 y la Puerta 8, ambas equipadas con rampas y asistencia dedicada por parte del personal."
      }
    }
  },
  {
    id: "FAQ23",
    category: "accessibility",
    question: "Are accessible seating areas available?",
    answer: "Yes, accessible seating with companion seats is available on the Ground Level near Sections 105–112 and Sections 305–312.",
    keywords: ["accessible seating", "disabled seating", "wheelchair seats", "asientos accesibles", "disabled section"]
  },
  {
    id: "FAQ24",
    category: "accessibility",
    question: "Is there support for visually or hearing-impaired fans?",
    answer: "Audio-description headsets are available at Guest Services near Gate 1. Sign-language interpreters can be requested 48 hours in advance via the stadium app.",
    keywords: ["visually impaired", "hearing impaired", "audio-description", "sign language", "discapacidad visual"]
  },
  {
    id: "FAQ25",
    category: "accessibility",
    question: "Are wheelchairs available for rent or borrowing?",
    answer: "Yes, a limited number of wheelchairs are available free of charge at Guest Services desks near Gate 1, Gate 12, and Gate 20 (first-come, first-served).",
    keywords: ["wheelchair rent", "borrow wheelchair", "wheelchair rental", "silla de ruedas gratis", "wheelchair free"]
  },
  {
    id: "FAQ26",
    category: "emergency",
    question: "What is the emergency assembly point?",
    answer: "In case of evacuation, the designated assembly points are the North Parking Lot and the East Plaza near Gate 12. Follow illuminated exit signs.",
    keywords: ["emergency assembly", "evacuation point", "assembly point", "puntos de reunion", "fire exit", "evacuation"],
    variants: {
      en: {
        question: "What is the emergency assembly point?",
        answer: "In case of evacuation, the designated assembly points are the North Parking Lot and the East Plaza near Gate 12. Follow illuminated exit signs."
      },
      hi: {
        question: "आपातकालीन असेंबली पॉइंट (एकत्र होने का स्थान) कहाँ है?",
        answer: "निकासी (Evacuation) के मामले में, निर्दिष्ट असेंबली पॉइंट नॉर्थ पार्किंग लॉट और गेट 12 के पास ईस्ट प्लाजा हैं। प्रकाशित निकास संकेतों (exit signs) का पालन करें।"
      },
      es: {
        question: "¿Cuál es el punto de encuentro en caso de emergencia?",
        answer: "En caso de evacuación, los puntos de reunión designados son el Estacionamiento Norte y la Plaza Este cerca de la Puerta 12. Siga las señales de salida iluminadas."
      }
    }
  },
  {
    id: "FAQ27",
    category: "emergency",
    question: "Who do I contact for a medical emergency inside the stadium?",
    answer: "First Aid stations are located near Gate 3, Gate 12, and Gate 20. For emergencies, alert the nearest volunteer or steward, who can radio the on-site medical team immediately.",
    keywords: ["medical emergency", "first aid", "doctor", "injured", "sick", "primeros auxilios", "first aid kahan hai", "injured volunteer"]
  },
  {
    id: "FAQ28",
    category: "general",
    question: "Where can fans charge their phones?",
    answer: "Free phone charging stations are available at the Main Concourse and near Food Courts 2 and 3.",
    keywords: ["charge phone", "charging station", "phone battery", "charger", "cargar telefono"]
  },
  {
    id: "FAQ29",
    category: "general",
    question: "Is Wi-Fi available inside the stadium?",
    answer: "Yes, free stadium Wi-Fi (\"FIFA2026-FreeWiFi\") is available throughout the venue, including all concourse and seating areas.",
    keywords: ["wifi", "wi-fi", "internet", "stadium wifi", "fifa2026-freewifi"]
  },
  {
    id: "FAQ30",
    category: "general",
    question: "What languages do volunteers typically support?",
    answer: "Volunteers are trained in English plus at least one additional language, and use the AI Co-Pilot translation tool for all other languages including Spanish, French, Arabic, Hindi, Mandarin, Portuguese, German, Japanese, and Korean.",
    keywords: ["languages supported", "volunteer languages", "copilot translate", "idiomas", "languages"]
  },

  // --- Map Descriptions ---
  {
    id: "MAP01",
    category: "layout",
    answer: "The stadium has 4 main sides: North, South, East, and West. There are 24 entry gates numbered Gate 1 to Gate 24, distributed evenly around the perimeter. Gate 1 is the Main Entrance, located on the South side, directly facing the main plaza and transit hub.",
    keywords: ["stadium layout", "main sides", "number of gates", "gate 1 main entrance"]
  },
  {
    id: "MAP02",
    category: "layout",
    answer: "The stadium has 3 seating levels: Ground Level (Sections 100–140), Middle Level (Sections 200–240), and Upper Level (Sections 300–340). Lower-numbered sections are closer to the South (Gate 1) side; higher-numbered sections are closer to the North side.",
    keywords: ["seating levels", "sections", "ground level sections", "middle level sections", "upper level sections"]
  },
  {
    id: "MAP03",
    category: "layout",
    answer: "Gate 1 (Main Entrance, South Side): Connects to Main Concourse, Guest Services, Lost & Found, currency exchange kiosks, and audio-description headset counter. Nearest parking: none (transit hub side).",
    keywords: ["gate 1", "main entrance gate 1", "south side gate 1"]
  },
  {
    id: "MAP04",
    category: "layout",
    answer: "Gate 5 (West Side): Nearest to Metro/Subway station (5-minute walk). Wheelchair-accessible entrance with ramp. Nearest washroom and family restroom located 30 meters inside, to the right.",
    keywords: ["gate 5 metro", "gate 5 wheelchair", "gate 5 washroom", "west side gate 5"]
  },
  {
    id: "MAP05",
    category: "layout",
    answer: "Gate 8 (West Side, adjacent to Gate 5): Wheelchair-accessible entrance. Leads to Food Court 2 and escalators to Upper Level Sections 210–220. Also connects to Section 214 via right-turn after escalator.",
    keywords: ["gate 8", "gate 8 wheelchair", "gate 8 food", "escalator gate 8"]
  },
  {
    id: "MAP06",
    category: "layout",
    answer: "Gate 12 (East Side): Nearest to Parking Lot B (accessible/reserved parking) and the Rideshare Pickup/Drop-off zone. Ground floor washroom is 50 meters to the left after entry, next to Food Court 3. ATM available near this gate.",
    keywords: ["gate 12 east", "gate 12 parking", "gate 12 rideshare", "gate 12 atm", "gate 12 food court"]
  },
  {
    id: "MAP07",
    category: "layout",
    answer: "Gate 20 (North Side): Includes a Guest Services desk, First Aid station, and free wheelchair rental point. Nearest washroom is directly adjacent to the gate.",
    keywords: ["gate 20", "gate 20 first aid", "gate 20 wheelchair", "gate 20 washroom", "north side gate 20"]
  },
  {
    id: "MAP08",
    category: "layout",
    answer: "Gate 3 (South-East, between Gate 1 and Gate 5): Houses an ATM and a First Aid station. Frequently used by fans arriving from South Parking areas.",
    keywords: ["gate 3", "gate 3 atm", "gate 3 first aid"]
  },
  {
    id: "MAP09",
    category: "transit",
    answer: "Parking Lot A (General Parking): Located on the North side of the stadium, closest to Gate 20 and Gate 24. Standard fan parking, no reservation required.",
    keywords: ["parking lot a", "general parking lot a", "parking lot a gate 20"]
  },
  {
    id: "MAP10",
    category: "transit",
    answer: "Parking Lot B (Accessible/Reserved Parking): Located on the East side, closest to Gate 12. Requires pre-booked accessible parking pass.",
    keywords: ["parking lot b", "accessible parking b", "reserved parking b", "parking near gate 12"]
  },
  {
    id: "MAP11",
    category: "transit",
    answer: "Metro/Subway Station: Located adjacent to the West side of the stadium, a 5-minute walk from Gate 5 and Gate 8. Blue Line trains run every 10 minutes on match days.",
    keywords: ["metro station", "subway station", "blue line trains", "train station", "metro walk"]
  },
  {
    id: "MAP12",
    category: "transit",
    answer: "Shuttle Bus Drop-off: Located at the South Plaza, near Gate 1, with buses arriving from downtown every 15 minutes starting 3 hours before kickoff.",
    keywords: ["shuttle bus dropoff", "bus drop off", "shuttle downtown", "south plaza bus"]
  },
  {
    id: "MAP13",
    category: "transit",
    answer: "Rideshare (Uber/Lyft) Zone: Located on the East side, adjacent to Gate 12, clearly marked with overhead signage and volunteer marshals.",
    keywords: ["rideshare zone", "uber zone", "lyft zone", "rideshare dropoff"]
  },
  {
    id: "MAP14",
    category: "food",
    answer: "Food Court 1: Located near Gate 1 (Main Entrance / South side), offering international cuisine and family-friendly dining.",
    keywords: ["food court 1", "gate 1 food", "dining gate 1"]
  },
  {
    id: "MAP15",
    category: "food",
    answer: "Food Court 2: Located near Gate 8 (West side), offering local cuisine, vegetarian, and vegan options.",
    keywords: ["food court 2", "gate 8 food", "vegetarian court 2"]
  },
  {
    id: "MAP16",
    category: "food",
    answer: "Food Court 3: Located near Gate 12 (East side), next to the ground-floor washroom, offering quick-service snacks and beverages.",
    keywords: ["food court 3", "gate 12 food", "snacks gate 12"]
  },
  {
    id: "MAP17",
    category: "accessibility",
    answer: "Wheelchair-Accessible Entrances: Gate 5 and Gate 8 (both West side), each equipped with ramps and dedicated volunteer assistance.",
    keywords: ["wheelchair accessible entrances", "accessible entrance gate 5", "accessible entrance gate 8"]
  },
  {
    id: "MAP18",
    category: "accessibility",
    answer: "Accessible Seating Areas: Ground Level Sections 105–112 (South-West) and Sections 305–312 (Upper Level, South-West), both with companion seating.",
    keywords: ["accessible seating areas", "section 105 seating", "section 305 seating"]
  },
  {
    id: "MAP19",
    category: "accessibility",
    answer: "Sign Language / Audio-Description Services: Available at Gate 1 Guest Services desk. Must be requested 48 hours in advance via the official app.",
    keywords: ["sign language service", "audio description service", "guest services gate 1"]
  },
  {
    id: "MAP20",
    category: "emergency",
    answer: "Emergency Assembly Points: North Parking Lot (Lot A) and East Plaza near Gate 12. All illuminated exit signs direct fans to the nearest assembly point during evacuation.",
    keywords: ["emergency assembly points", "evacuation assembly", "assembly zone lot a"]
  },
  {
    id: "MAP21",
    category: "emergency",
    answer: "First Aid Stations: Located near Gate 3 (South-East), Gate 12 (East), and Gate 20 (North). Each station is staffed throughout the match and 1 hour after.",
    keywords: ["first aid stations", "first aid gate 3", "first aid gate 12", "first aid gate 20"]
  }
];
