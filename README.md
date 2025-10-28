# AI Cost Calculator

A simple Single Page Application (SPA) built with TanStack Start that estimates API costs for AI and LLM models.

## Quick Deploy

Deploy this application with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/ai-cost-calculator)

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/yourusername/ai-cost-calculator)

> **Note:** Replace `yourusername` with your GitHub username in the URLs above.

## Features

- **Multiple Input Modes:**
  - Token Count: Enter exact token counts
  - Text Length: Calculate based on character count
  - Paste Text: Paste actual text for automatic token estimation
- **50+ AI Models** from major providers:
  - OpenAI (GPT-5, GPT-4o, GPT-3.5 Turbo, etc.)
  - Anthropic (Claude 4, Claude 3.7, Claude 3.5, etc.)
  - Google (Gemini 2.5 Pro, Gemini 1.5, etc.)
  - Meta (Llama 4, Llama 3.3, Llama 3.1)
  - Mistral AI (Large, Medium, Small, Mixtral)
  - Cohere (Command R+, Command A, Aya Expanse)
  - AI21 Labs (Jamba)
  - DeepSeek (V3, V3.2, Reasoner)
  - xAI (Grok 4, Grok 3, Grok 2)
  - Together AI, Groq, Cerebras, Fireworks AI
- **Provider Filtering** to quickly find models
- **Detailed Pricing Information** per model
- **Cost Breakdowns** for single requests, 1K requests, and 1M requests
- **Real-time Calculations** as you type
- **Responsive Design** works on all devices

## Getting Started

### Prerequisites

- Node.js 18+ or npm/pnpm

### Installation

1. Install dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Build

Build for production:

```bash
npm run build
```

### Preview Production Build

Preview the production build locally:

```bash
npm start
```

## Usage

1. **Choose an input mode:**
   - **Token Count**: If you know exact token counts
   - **Text Length**: If you know character counts (auto-estimates tokens)
   - **Paste Text**: Paste actual text for automatic calculation

2. **Enter your data** based on the selected mode

3. **Select a provider** (optional - filters the model list)

4. **Select a model** from the dropdown

5. **View the estimated costs:**
   - Per single request
   - Per 1,000 requests
   - Per 1,000,000 requests
   - Detailed cost breakdown

## Pricing Data

The pricing data is stored in `src/data/pricing.ts` and includes current pricing for major AI models as of January 2025. Prices are in USD per 1 million tokens.

To update pricing:

1. Open `src/data/pricing.ts`
2. Modify the `pricingData` array
3. Add new models or update existing ones

## Project Structure

```
ai-cost-calculator/
├── src/
│   ├── data/
│   │   └── pricing.ts          # Pricing data for all AI models
│   ├── routes/
│   │   ├── __root.tsx          # Root layout component
│   │   └── index.tsx           # Main calculator page
│   ├── router.tsx              # Router configuration
│   └── routeTree.gen.ts        # Generated route tree
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Technologies Used

- [TanStack Start](https://tanstack.com/start) - Full-stack React framework
- [TanStack Router](https://tanstack.com/router) - Type-safe routing
- [Vite](https://vite.dev/) - Build tool
- [React](https://react.dev/) - UI library
- [TypeScript](https://www.typescriptlang.org/) - Type safety

## Deployment

For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md)

### Quick Start - Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel dashboard
3. Deploy (zero configuration needed)

### Quick Start - Docker

```bash
# Build the Docker image
docker build -t ai-cost-calculator .

# Run the container
docker run -p 3000:3000 ai-cost-calculator
```

Visit the [deployment guide](./DEPLOYMENT.md) for:
- Vercel deployment (recommended)
- Netlify deployment
- Docker deployment
- VPS/Server deployment
- SSL setup
- Custom domains

## Contributing

Contributions are welcome! We especially appreciate help with:

- **Adding new AI models** and their pricing data
- **Updating existing pricing** when models change
- **Improving the user interface**
- **Adding new features**

### Adding New Models

Want to add a new AI model? Check out our comprehensive [Contributing Guide](./CONTRIBUTING.md) for detailed instructions on how to:

- Find accurate pricing information
- Add new models to the database
- Follow naming conventions
- Test your changes
- Submit a pull request

### Quick Start for Contributors

1. Fork the repository
2. Add your model data to `src/data/pricing.ts`
3. Run `npm run validate` to check for issues
4. Test locally with `npm run dev`
5. Submit a pull request

See [EXAMPLE.md](./EXAMPLE.md) for a step-by-step example of adding a new model.

## License

MIT
