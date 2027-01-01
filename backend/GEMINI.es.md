[English](GEMINI.md) | **Español**

# Gemini

Integración opcional mediante Google Gen AI SDK (`google-genai==2.34.0`). Configuración local en PowerShell, desde backend:

```powershell
$env:LLM_ENABLED = "true"
$env:LLM_PROVIDER = "gemini"
$env:LLM_MODEL_NAME = "gemini-3.5-flash-lite"
$env:LLM_API_KEY = Read-Host "Gemini API key" -MaskInput
python run_local.py
```

En Vercel configura las mismas variables exclusivamente en el backend. No guardes claves en Git ni en variables VITE_. Gemini recibe contexto de los JSON y un historial filtrado; no introduzcas datos personales reales. Python controla las reservas simuladas. Si Gemini no está disponible, el backend responde mediante reglas deterministas cuando es posible. El presupuesto local por proceso es de 10 solicitudes/minuto y 100/24 horas; enfriamiento de 60 segundos tras fallos aplicables y timeout de 12 segundos. No garantiza una cuota global ni ausencia de costes: consulta las condiciones del proveedor.


## Idioma

El chat admite `idioma: "es" | "en"`. Las consultas inglesas añaden una instrucción de idioma al contexto del modelo. Python adapta las consultas y traduce respuestas estructuradas mediante diccionarios; las reglas de reserva son compartidas. La cobertura lingüística es limitada.
