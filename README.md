# Tech Forecast 🚀

A sleek, futuristic weather forecast application providing current, hourly, and daily weather predictions for any location on Earth. A NASA Space Apps Challenge Project Concept.

## 🔧 Getting Started

### 1. Quick Start
Get the project up and running on your local machine:

```bash
# Clone the repository
git clone https://github.com/nishantgits/tech-forecast.git

# Navigate into the directory
cd tech-forecast

# Install dependencies
npm install
```

### 2. Configure Environment Variables
The app requires an API key from [WeatherAPI.com](https://www.weatherapi.com/).

1. Create a `.env.local` file in the root directory:
   ```bash
   cp .env.example .env.local
   ```
2. Open `.env.local` and add your API key:
   ```env
   VITE_WEATHER_API_KEY=your_api_key_here
   ```

### 3. Development
Start the local development server:
```bash
npm run dev
```

---

## 🚀 Deployment

### Build for Production
Before deploying, generate the optimized production build:
```bash
npm run build
```

### Option A: Vercel (Recommended)
The easiest way to deploy is using the Vercel CLI:
```bash
# Install CLI
npm i -g vercel

# Deploy
vercel --prod
```
> **Note:** Ensure you add `VITE_WEATHER_API_KEY` in **Project Settings > Environment Variables** on the Vercel dashboard.

### Option B: Netlify
```bash
# Install CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

### Alternative Deployment Methods
*   **GitHub Integration:** Connect your repo to Vercel or Netlify for automatic "push-to-deploy."
*   **Drag & Drop:** You can manually upload the `dist` folder to the Netlify dashboard.
*   **Custom Domains:** Both platforms offer free SSL and easy custom domain setup in their respective dashboards.

---
Powered by WeatherAPI. A NASA Space Apps Challenge Project, now Open Source.
