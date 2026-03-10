// forge-core.js

document.addEventListener('DOMContentLoaded', () => {
    const chatContainer = document.getElementById('chat-container');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    const systemLogs = document.getElementById('system-logs');

    // Función para añadir logs de sistema
    const addLog = (text) => {
        const log = document.createElement('div');
        log.textContent = `[${new Date().toLocaleTimeString()}] ${text}`;
        systemLogs.prepend(log);
        if (systemLogs.children.length > 8) systemLogs.lastChild.remove();
    };

    // Función para añadir mensajes a la UI
    const addMessage = (text, sender = 'ai') => {
        const msgDiv = document.createElement('div');
        msgDiv.className = sender === 'ai' ? 'message-ai max-w-[80%]' : 'message-user max-w-[80%]';
        msgDiv.textContent = text;
        chatContainer.appendChild(msgDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    };

    // Motor de Procesamiento de Lenguaje Natural (NLP) Simple
    const processInput = (input) => {
        const query = input.toLowerCase();
        addLog(`Procesando query: "${query.substring(0, 15)}..."`);

        // Simulación de búsqueda en "Miles de millones de comandos"
        // Buscamos coincidencias de palabras clave
        let foundResponse = null;

        for (const intent of BRAIN_DATABASE.intents) {
            if (intent.keywords.some(key => query.includes(key))) {
                const randomResp = intent.responses[Math.floor(Math.random() * intent.responses.length)];
                foundResponse = typeof randomResp === 'function' ? randomResp() : randomResp;
                break;
            }
        }

        if (!foundResponse) {
            foundResponse = BRAIN_DATABASE.fallback[Math.floor(Math.random() * BRAIN_DATABASE.fallback.length)];
        }

        // Simular latencia de "pensamiento"
        setTimeout(() => {
            addMessage(foundResponse, 'ai');
            addLog("Respuesta generada con éxito.");
        }, 400);
    };

    // Event Listeners
    const handleSend = () => {
        const text = userInput.value.trim();
        if (text) {
            addMessage(text, 'user');
            userInput.value = '';
            processInput(text);
        }
    };

    sendBtn.addEventListener('click', handleSend);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSend();
    });

    // Efecto visual de inicio
    addLog("Sincronizando núcleos cuánticos...");
    setTimeout(() => addLog("Base de datos OMEGA cargada."), 1000);
});