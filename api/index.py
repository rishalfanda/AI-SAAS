import os
from fastapi import FastAPI, Depends  # type: ignore
from fastapi.responses import StreamingResponse  # type: ignore
from fastapi_clerk_auth import (
    ClerkConfig,
    ClerkHTTPBearer,
    HTTPAuthorizationCredentials,
)  # type: ignore
from google import genai  # type: ignore

app = FastAPI()

clerk_config = ClerkConfig(jwks_url=os.getenv("CLERK_JWKS_URL"))
clerk_guard = ClerkHTTPBearer(clerk_config)

# Client Gemini – baca GEMINI_API_KEY dari env
gemini_client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))


@app.get("/api")
def idea(creds: HTTPAuthorizationCredentials = Depends(clerk_guard)):
    # User ID dari JWT – bisa dipakai untuk logging, limit per user, dsb
    user_id = creds.decoded["sub"]  # noqa: F841

    prompt = (
        "Reply with a new business idea for AI Agents, "
        "formatted with headings, sub-headings and bullet points"
    )

    # Streaming dari Gemini
    stream = gemini_client.models.generate_content_stream(
        model=os.getenv("GEMINI_MODEL", "gemini-2.5-flash"),
        contents=prompt,
    )

    def event_stream():
        for chunk in stream:
            text = chunk.text
            if not text:
                continue

            # Pertahankan format baris seperti kode OpenAI sebelumnya
            lines = text.split("\n")
            for line in lines[:-1]:
                yield f"data: {line}\n\n"
                # baris kosong sebagai pemisah (Markdown line break)
                yield "data:  \n\n"
            yield f"data: {lines[-1]}\n\n"

    return StreamingResponse(event_stream(), media_type="text/event-stream")