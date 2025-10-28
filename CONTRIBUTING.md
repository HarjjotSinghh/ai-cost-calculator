# Contributing to AI Cost Calculator

Thank you for your interest in contributing to the AI Cost Calculator! This guide will help you add new AI models and their pricing data to the calculator.

## 🚀 Quick Start

1. Fork the repository
2. Create a new branch for your changes
3. Add the new model data following the guidelines below
4. Test your changes
5. Submit a pull request

## 📊 Adding New Models

### Step 1: Understand the Data Structure

All model pricing data is stored in `src/data/pricing.ts`. Each model follows this interface:

```typescript
interface ModelPricing {
  id: string          // Unique identifier (lowercase, hyphens)
  name: string        // Display name (e.g., "GPT-4o")
  provider: string    // Company name (e.g., "OpenAI")
  inputPricePer1M: number  // Price per 1 million input tokens
  outputPricePer1M: number // Price per 1 million output tokens
}
```

### Step 2: Find Accurate Pricing Information

Before adding a model, ensure you have **current and accurate pricing** from official sources:

- **OpenAI**: [OpenAI Pricing](https://openai.com/pricing)
- **Anthropic**: [Anthropic Pricing](https://www.anthropic.com/pricing)
- **Google**: [Google AI Pricing](https://ai.google.dev/pricing)
- **Meta**: Check official announcements or partner pricing
- **Mistral AI**: [Mistral Pricing](https://mistral.ai/pricing/)
- **Cohere**: [Cohere Pricing](https://cohere.com/pricing)

### Step 3: Add Your Model Data

1. **Open** `src/data/pricing.ts`
2. **Find** the appropriate provider section
3. **Add** your model following this format:

```typescript
{
  id: 'model-name-here',
  name: 'Model Display Name',
  provider: 'Provider Name',
  inputPricePer1M: 2.50,    // Price per 1M input tokens
  outputPricePer1M: 10.00,  // Price per 1M output tokens
},
```

### Step 4: Naming Conventions

#### ID Format
- Use lowercase letters
- Use hyphens or periods to separate words
- Be descriptive but concise
- Examples: `gpt-4o`, `claude-3.5-sonnet`, `gemini-1.5-pro`

#### Provider Names
- Use the official company name
- Keep it consistent with existing entries
- Examples: `OpenAI`, `Anthropic`, `Google`, `Meta`, `Mistral AI`, `Cohere`

#### Model Names
- Use the official model name as displayed by the provider
- Include version numbers when relevant
- Examples: `GPT-4o`, `Claude 3.5 Sonnet`, `Gemini 1.5 Pro`

### Step 5: Pricing Guidelines

#### Currency
- All prices are in **USD**
- Use decimal format (e.g., `2.50` not `2.5`)

#### Precision
- Round to 2 decimal places for prices ≥ $1.00
- Round to 3 decimal places for prices < $1.00
- Examples: `2.50`, `0.075`, `0.150`

#### Token Pricing
- Always specify both input and output pricing
- If a model has the same price for input/output, use the same value
- If pricing varies by region, use the most common/default pricing

## 📝 Example: Adding a New Model

Let's say you want to add "GPT-4 Turbo 2024-04-09":

```typescript
// In src/data/pricing.ts, find the OpenAI section and add:

{
  id: 'gpt-4-turbo-2024-04-09',
  name: 'GPT-4 Turbo (2024-04-09)',
  provider: 'OpenAI',
  inputPricePer1M: 10.00,
  outputPricePer1M: 30.00,
},
```

## 🧪 Testing Your Changes

### Local Testing
1. Run the development server: `npm run dev`
2. Navigate to the calculator
3. Select your new provider/model
4. Verify the pricing displays correctly
5. Test cost calculations with sample inputs

### Verification Checklist
- [ ] Model appears in the provider dropdown
- [ ] Model appears in the model dropdown when provider is selected
- [ ] Pricing information displays correctly
- [ ] Cost calculations work as expected
- [ ] No console errors

## 📋 Pull Request Guidelines

### Required Information
When submitting a PR, please include:

1. **Model Details**:
   - Model name and provider
   - Official pricing source URL
   - Pricing verification date

2. **Changes Made**:
   - List of models added
   - Any modifications to existing data

3. **Testing**:
   - Confirmation that you've tested locally
   - Screenshots of the new model in action (optional)

### PR Template
```markdown
## Add [Model Name] from [Provider]

### Model Information
- **Model**: [Model Name]
- **Provider**: [Provider Name]
- **Pricing Source**: [Official URL]
- **Verification Date**: [Date]

### Changes
- Added [Model Name] to pricing data
- [Any other changes]

### Testing
- [x] Tested locally
- [x] Verified pricing accuracy
- [x] Confirmed cost calculations work

### Screenshots
[Optional: Add screenshots of the new model in the calculator]
```

## 🔍 Common Issues and Solutions

### Issue: Model doesn't appear in dropdown
**Solution**: Check that the provider name matches exactly with existing entries (case-sensitive)

### Issue: Pricing seems incorrect
**Solution**: Double-check the official pricing source and ensure you're using the correct currency and units

### Issue: Cost calculations are wrong
**Solution**: Verify that input/output prices are correctly specified and in the right format

### Issue: Build errors
**Solution**: Ensure your TypeScript syntax is correct and all required fields are provided

## 📚 Additional Resources

### Useful Links
- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Anthropic API Documentation](https://docs.anthropic.com/)
- [Google AI Documentation](https://ai.google.dev/docs)
- [Mistral AI Documentation](https://docs.mistral.ai/)

### Community
- [GitHub Issues](https://github.com/HarjjotSinghh/ai-cost-calculator/issues) - Report bugs or request features
- [GitHub Discussions](https://github.com/HarjjotSinghh/ai-cost-calculator/discussions) - Ask questions or share ideas

## 🤝 Code of Conduct

Please be respectful and constructive in all interactions. We welcome contributions from everyone regardless of experience level.

## 📄 License

By contributing to this project, you agree that your contributions will be licensed under the same license as the project.

---

**Need Help?** Feel free to open an issue or start a discussion if you have questions about contributing!
