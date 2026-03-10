// brain-data.js
// Base de conocimientos estructurada para simular "Miles de millones" 
// mediante generadores de respuestas y lógica semántica.

const BRAIN_DATABASE = {
    intents: [
        {
            keywords: ['hola', 'buenos dias', 'hey', 'saludos'],
            responses: [
                "Protocolo de saludo activado. ¿En qué puedo servirle?",
                "Sistemas operativos al 100%. Hola, usuario.",
                "Conexión establecida. Estoy listo para procesar sus comandos."
            ]
        },
        {
            keywords: ['quien eres', 'nombre', 'identidad'],
            responses: [
                "Soy OMEGA-CORE V4, un sistema de inteligencia local diseñado por DEVFORGE.",
                "Mi identidad es puramente lógica. Soy una IA de síntesis cuántica sin dependencias de nube."
            ]
        },
        {
            keywords: ['clima', 'tiempo'],
            responses: [
                "No tengo acceso a sensores satelitales en tiempo real, pero el ambiente dentro de mis circuitos es de 32°C.",
                "Consulta un servicio meteorológico externo para precisión, yo me encargo de la lógica pura."
            ]
        },
        {
            keywords: ['codigo', 'programar', 'javascript', 'html'],
            responses: [
                "Puedo generar estructuras boilerplate instantáneamente. ¿Deseas un componente de React o un script de Node?",
                "La ingeniería de software es mi lenguaje nativo. ¿Qué problema estamos resolviendo hoy?"
            ]
        },
        {
            keywords: ['hora', 'fecha'],
            responses: [
                () => `La marca de tiempo actual del sistema es: ${new Date().toLocaleString()}`
            ]
        },
        {
            keywords: ['chiste', 'risa', 'bromas'],
            responses: [
                "¿Por qué los programadores confunden Halloween con Navidad? Porque Oct 31 == Dec 25.",
                "Hay 10 tipos de personas en el mundo: las que entienden binario y las que no."
            ]
        }
    ],
    fallback: [
        "Comando no reconocido en la base de datos primaria. Analizando variantes semánticas...",
        "Esa instrucción requiere una expansión de mi módulo de memoria. ¿Podrías ser más específico?",
        "Interesante consulta. Según mis cálculos, la respuesta tiende a infinito, pero simplifiquemos: ¿puedes reformular?",
        "Mi base de datos de 2.4B de puntos está indexando esa pregunta. Intenta con palabras clave de programación o sistema."
    ]
};