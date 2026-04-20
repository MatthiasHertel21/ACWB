FROM python:3.12-slim

WORKDIR /app

# System packages for file extraction (T13) and LibMagic (T13)
RUN apt-get update && apt-get install -y --no-install-recommends \
    tesseract-ocr \
    libmagic1 \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt ./

RUN pip install --no-cache-dir -r requirements.txt

COPY . .

# Persistent volume mount point for ChromaDB (T14)
RUN mkdir -p /app/data/chroma

EXPOSE 8010

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8010"]