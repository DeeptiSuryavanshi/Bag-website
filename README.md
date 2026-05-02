# Aurelia Luxury Handbag Boutique

A modular, high-end luxury handbag website built with a modern backend and a sleek frontend interface.

## Features

- **Heritage Page**: A beautiful landing page featuring CSS-driven parallax scrolling and minimalist typography detailing the brand's legacy.
- **Boutique Page**: A responsive CSS Grid-based product showcase with a persistent shopping cart powered by `localStorage`.
- **Concierge Page**: A dual-purpose contact page featuring a minimalist inquiry form and an integrated AI Personal Stylist chatbot interface.
- **Luxury Aesthetic**: Curated color palette including Ivory (`#F9F8F4`), Charcoal (`#2D2D2D`), and Gold (`#D4AF37`).
- **Backend Infrastructure**: Powered by Flask for lightweight, reliable routing and mock API integrations.

## Tech Stack

- **Backend**: Python 3.14 / Flask
- **Frontend**: HTML5, CSS3 (Flexbox/Grid), Vanilla JavaScript
- **Deployment Ready**: Includes a `Dockerfile` for easy deployment to Google Cloud Run or any containerized environment.

## Running Locally

1. **Install Dependencies**:
   Ensure you have Python installed, then run:
   ```bash
   pip install -r requirements.txt
   ```

2. **Start the Server**:
   ```bash
   python main.py
   ```

3. **View the Application**:
   Open your browser and navigate to `http://127.0.0.1:8000`.

## Deployment

This application includes a `Dockerfile` and is pre-configured for deployment to Google Cloud Run using the `gunicorn` WSGI HTTP server.

```bash
gcloud run deploy aurelia-boutique --source .
```
