// Configuración API Gemini
export const API_KEY = "AIzaSyBnH3J38_dKs2AW6VZTMJZ7j83O9tpNxkI";
const url = "https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=" + API_KEY;

// Referencias a elementos del DOM
const input = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");
const responseBox = document.getElementById("response");
const canvas = document.getElementById("circleCanvas");
const ctx = canvas.getContext("2d");

// Estado actual del color
let currentColor = "gray";

// Dibuja el círculo con el color actual
function drawCircle(color) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.beginPath();
  ctx.arc(canvas.width / 2, canvas.height / 2, 80, 0, 2 * Math.PI);
  ctx.fillStyle = color;////AQUI SE AGREGA EL COLOR
  ctx.fill();
  ctx.stroke();
}

// Dibuja el círculo inicial
drawCircle(currentColor);

// Función para llamar a Gemini y obtener el color sugerido
async function askGemini(prompt) {
  const fullPrompt = `
Eres un asistente que responde únicamente con un color CSS válido (como "red", "#00FF00", "rgb(0,0,255)", "lightblue", etc.).
El usuario dirá frases como "pinta el círculo de rojo" o "hazlo verde".
Tu única respuesta debe ser el color en formato válido.
Usuario: ${prompt}
Color:`;

  const body = {
    contents: [{ role: "user", parts: [{ text: fullPrompt }] }],
  };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await res.json();
    console.log("Datos de respuesta:", data);
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    console.log("Respuesta de Gemini:", text);

    if (!text) throw new Error("No se recibió respuesta del modelo.");
    return text;
  } catch (error) {
    console.error("Error:", error);
    return null;
  }
}

// Evento de enviar
sendBtn.addEventListener("click", async () => {
  const userText = input.value.trim();
  if (!userText) return;

  responseBox.textContent = "Pensando...";
  const color = await askGemini(userText);

  if (color) {
    responseBox.textContent = `Gemini sugiere el color: ${color}`;
    currentColor = color;
    drawCircle(currentColor);
  } else {
    responseBox.textContent = "Error al obtener color.";
  }

  input.value = "";
});
