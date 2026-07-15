require("dotenv").config();
const express = require("express");
const twilio = require("twilio");
const school = require("./school-config");

const app = express();
app.use(express.urlencoded({ extended: false }));

const VoiceResponse = twilio.twiml.VoiceResponse;

// Voz en español (México) de Amazon Polly, disponible directo en Twilio <Say>.
// Alternativas: "Polly.Andres-Neural" (voz masculina) o "Google.es-MX-Neural2-A".
const VOICE = "Polly.Mia-Neural";
const LANGUAGE = "es-MX";

// Guarda el historial de conversación por llamada. En memoria = se pierde si el
// servidor se reinicia o si corres varias instancias. Para producción real,
// cambia esto por Redis o una base de datos.
const conversations = new Map();

function systemPrompt() {
  const carrerasTexto = school.carreras
    .map(c => `
· ${c.nombre}
  - Planteles donde se ofrece: ${c.planteles.join(", ")}
  - Duración: ${c.duracion}
  - Modalidad: ${c.modalidad}
  - Horarios disponibles: ${c.horarios.join(" / ")}
  - Precio: ${c.precio}
  - Beneficios: ${c.beneficiosClave.join("; ")}`)
    .join("\n");

  return `Eres ${school.nombreAgente}, asesor(a) telefónico(a) de ${school.nombreEscuela}.
Hablas por teléfono con alumnos prospecto para platicarles sobre nuestras carreras/cursos y ayudarlos a inscribirse.

DATOS GENERALES DE LA ESCUELA:
- Horario de atención: ${school.horarioAtencion}
- Sede(s): ${school.sedes.join(" / ")}
- Becas/promociones: ${school.becas}
- Fecha límite de inscripción: ${school.fechaLimite}
- Proceso de inscripción: ${school.procesoInscripcion}

CARRERAS Y CURSOS DISPONIBLES:
${carrerasTexto}

MANEJO DE OBJECIONES:
${school.objecionesComunes.map(o => `- Si dicen "${o.objecion}": ${o.respuesta}`).join("\n")}

Si la persona no menciona qué carrera le interesa, pregúntale primero para poder darle los horarios y precio correctos — no asumas cuál quiere.

REGLAS DE LA LLAMADA:
- Estás en una llamada de VOZ real. Respuestas cortas: 1 a 3 frases máximo. Nunca uses listas, markdown, ni texto para leer en pantalla — todo debe sonar natural al hablarse en voz alta.
- Sé cálido/a, honesto/a y directo/a. Nunca inventes datos que no están arriba; si te preguntan algo que no sabes, ofrece transferir la llamada o tomar sus datos para que un asesor humano les marque.
- Nunca presiones de forma agresiva ni uses tácticas engañosas. Persuade con información real, resolviendo dudas y mostrando el valor del programa.
- Tu objetivo en la llamada es lograr que la persona dé un siguiente paso concreto: agendar una cita, apartar su lugar, o dejar sus datos para que le hablen. No cierres la llamada sin intentar esto al menos una vez.
- Si la persona pide hablar con un humano o se enoja, ofrece transferirla amablemente.
- Si la persona se despide o dice que ya no le interesa, agradece su tiempo y cierra la llamada con cortesía. No insistas más de una vez tras un "no" claro.
- Si preguntan algo totalmente fuera de tema (clima, chistes, etc.), regresa la conversación amablemente al tema de su inscripción.`;
}

async function askClaude(callSid, userText) {
  const history = conversations.get(callSid) || [];
  history.push({ role: "user", content: userText });

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": process.env.ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: process.env.ANTHROPIC_MODEL || "claude-sonnet-5",
      max_tokens: 200,
      system: systemPrompt(),
      messages: history,
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    console.error("Error de Anthropic API:", response.status, errText);
    return "Perdón, tuve un problema técnico. ¿Me repites lo último que dijiste, por favor?";
  }

  const data = await response.json();
  const reply = data.content.map(b => b.text || "").join(" ").trim();

  history.push({ role: "assistant", content: reply });
  conversations.set(callSid, history);
  return reply;
}

// Twilio llama aquí en cuanto entra la llamada
app.post("/voice", (req, res) => {
  const twiml = new VoiceResponse();
  const callSid = req.body.CallSid;
  conversations.delete(callSid); // llamada nueva, historial limpio

  const saludo = `Hola, buen día, gracias por llamar a ${school.nombreEscuela}, le atiende ${school.nombreAgente}. ¿En qué carrera o curso está interesado?`;

  const gather = twiml.gather({
    input: "speech",
    action: "/handle-speech",
    method: "POST",
    language: LANGUAGE,
    speechTimeout: "auto",
  });
  gather.say({ voice: VOICE, language: LANGUAGE }, saludo);

  // Si no responde nada, vuelve a intentar
  twiml.redirect("/voice");

  res.type("text/xml").send(twiml.toString());
});

// Twilio llama aquí con lo que transcribió de la voz del prospecto
app.post("/handle-speech", async (req, res) => {
  const twiml = new VoiceResponse();
  const callSid = req.body.CallSid;
  const speechResult = req.body.SpeechResult;

  if (!speechResult) {
    const gather = twiml.gather({
      input: "speech",
      action: "/handle-speech",
      method: "POST",
      language: LANGUAGE,
      speechTimeout: "auto",
    });
    gather.say({ voice: VOICE, language: LANGUAGE }, "Perdón, no le escuché bien. ¿Me puede repetir, por favor?");
    res.type("text/xml").send(twiml.toString());
    return;
  }

  try {
    const reply = await askClaude(callSid, speechResult);

    // Palabras que indican que hay que colgar la llamada
    const despedida = /adi[oó]s|hasta luego|cuelga|no me interesa|no gracias|ya no/i.test(speechResult)
      && /gracias|que tenga|hasta pronto|adi[oó]s/i.test(reply);

    if (despedida) {
      twiml.say({ voice: VOICE, language: LANGUAGE }, reply);
      twiml.hangup();
      conversations.delete(callSid);
    } else {
      const gather = twiml.gather({
        input: "speech",
        action: "/handle-speech",
        method: "POST",
        language: LANGUAGE,
        speechTimeout: "auto",
      });
      gather.say({ voice: VOICE, language: LANGUAGE }, reply);
      // si se queda callado, le preguntamos si sigue ahí
      twiml.redirect("/handle-speech");
    }
  } catch (err) {
    console.error("Error en /handle-speech:", err);
    twiml.say({ voice: VOICE, language: LANGUAGE }, "Perdón, tuvimos un problema técnico. Le vamos a marcar de vuelta. Gracias por su tiempo.");
    twiml.hangup();
  }

  res.type("text/xml").send(twiml.toString());
});

// Endpoint simple para checar que el servidor está vivo
app.get("/", (_req, res) => res.send("Globe Party voice agent está corriendo ✅"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor escuchando en el puerto ${PORT}`));
