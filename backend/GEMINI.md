**English** | [Español](GEMINI.es.md)

# Gemini

Optional integration using the Google Gen AI SDK (`google-genai==2.34.0`). Local PowerShell configuration from backend:

```powershell
$env:LLM_ENABLED = "true"
$env:LLM_PROVIDER = "gemini"
$env:LLM_MODEL_NAME = "gemini-3.5-flash-lite"
$env:LLM_API_KEY = Read-Host "Gemini API key" -MaskInput
python run_local.py
```

In Vercel configure the same variables on the backend only. Never store keys in Git or VITE_ variables. Gemini receives JSON context and filtered history; do not enter real personal data. Python controls simulated reservations. If Gemini is unavailable, the backend uses deterministic rules where possible. The per-process budget is 10 requests/minute and 100/24 hours, with a 60-second cooldown after applicable failures and a 12-second timeout. This does not guarantee a global quota or zero costs: check provider terms.


## Language

The chat accepts `idioma: "es" | "en"`. English requests add a language instruction to the model context. Python adapts English queries and translates structured responses using dictionaries; booking rules remain shared. Language coverage is limited.
