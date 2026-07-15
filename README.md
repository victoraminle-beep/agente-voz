# Agente de voz — llamadas a alumnos prospecto

Contesta llamadas entrantes por teléfono, platica con la persona usando Claude
para persuadirla de inscribirse, y responde con voz en español.

## 1. Antes de nada: llena tus datos reales

Abre `school-config.js` y reemplaza todos los `[...]` con la información real
de tu escuela: nombre, sedes, horario de atención, becas, y sobre todo el
arreglo `carreras` — ahí agregas **una entrada por cada carrera o curso** que
ofrezcas, con su propia duración, horarios de clase, precio y beneficios.
¿Tienes más de dos carreras? Copia y pega un bloque `{ ... }` extra dentro
del arreglo. El agente solo puede hablar con seguridad de lo que pongas ahí
— si algo no está en el archivo, te dirá que no tiene ese dato en vez de
inventarlo.

## 2. Consigue tus credenciales

- **Anthropic API key**: crea una cuenta en console.anthropic.com → API Keys
- **Twilio**: crea una cuenta gratis en twilio.com. La cuenta de prueba
  (trial) te da crédito gratis y un número de teléfono sin costo — es
  perfecto para hacer tus pruebas antes de gastar un peso. La única
  diferencia con la cuenta de pago es que Twilio agrega un mensaje corto de
  "cuenta de prueba" al inicio de cada llamada; desaparece en cuanto agregas
  una forma de pago y sales del modo trial. Para tu caso (contestar llamadas
  entrantes) no hay restricción de quién te puede marcar, así que puedes
  probar con tu propio celular o pedirle a alguien más que marque.
  Copia tu Account SID y Auth Token desde el dashboard principal.

## 3. Instala y configura

```bash
npm install
cp .env.example .env
# ahora edita .env y pega tus API keys reales
```

## 4. Pruébalo localmente (opcional pero recomendado)

```bash
npm start
```

Para que Twilio pueda "ver" tu servidor local necesitas un túnel público,
por ejemplo con [ngrok](https://ngrok.com):

```bash
ngrok http 3000
```

Copia la URL que te da ngrok (algo como `https://abcd1234.ngrok.app`).

## 5. Configura tu número de Twilio

En el dashboard de Twilio → Phone Numbers → tu número → sección "Voice":

- **A call comes in**: Webhook
- URL: `https://TU-DOMINIO/voice` (usa tu URL de ngrok para pruebas, o la de
  tu hosting real en producción)
- Método: HTTP POST

Guarda los cambios. Ahora, cuando alguien marque a ese número, tu agente
contestará.

## 6. Despliega en producción

Para que funcione 24/7 (no solo mientras tu computadora está prendida y
ngrok corriendo), sube este proyecto a un hosting como:

- [Render](https://render.com) (tiene plan gratuito, muy sencillo)
- [Railway](https://railway.app)
- [Fly.io](https://fly.io)

En cualquiera de estos: conecta tu repositorio, define las variables de
entorno (`ANTHROPIC_API_KEY`, `ANTHROPIC_MODEL`, `TWILIO_ACCOUNT_SID`,
`TWILIO_AUTH_TOKEN`), y usa la URL pública que te den como webhook de Twilio
en vez de la de ngrok.

## Cómo funciona (resumen técnico)

1. Alguien marca tu número de Twilio → Twilio hace POST a `/voice`
2. Tu servidor responde con TwiML: saluda y activa `<Gather>` para escuchar
   la voz de la persona (Twilio hace la transcripción automáticamente)
3. Lo que dice la persona llega transcrito a `/handle-speech`
4. Tu servidor manda esa transcripción + el guion (`school-config.js`) a
   Claude, que genera la respuesta persuasiva
5. Tu servidor responde con esa respuesta en voz (`<Say>`) y vuelve a
   escuchar — así se repite la conversación hasta que la llamada termina

## Limitaciones a tener en cuenta

- **Memoria de conversación**: se guarda en memoria del servidor. Si el
  servidor se reinicia a medio de una llamada, se pierde el contexto. Para
  volumen alto, cambia `conversations` (en `server.js`) por Redis.
- **Latencia**: cada turno de conversación toma ~1-3 segundos (transcripción
  + Claude + síntesis de voz). Es normal en agentes de voz con LLM, pero
  puede sentirse como una pequeña pausa antes de que "hable".
- **Cumplimiento legal**: revisa las leyes de telemarketing/protección de
  datos aplicables en tu país (en México, la LFPDPPP y el REPEP de
  telemarketing) antes de hacer llamadas salientes masivas. Este código está
  pensado para **contestar llamadas entrantes**; si luego quieres que también
  **haga** llamadas salientes a una lista de prospectos, es una función
  adicional que hay que agregar con cuidado regulatorio.
- **Voz**: usa `Polly.Mia-Neural` (español de México, Amazon Polly vía
  Twilio). Puedes probar otras voces cambiando la constante `VOICE` en
  `server.js`.
