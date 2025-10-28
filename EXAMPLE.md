# Example: Adding a New Model

This example shows how to add a new AI model to the cost calculator.

## Scenario
You want to add "GPT-4 Turbo 2024-04-09" from OpenAI.

## Step 1: Find Official Pricing
Visit [OpenAI's pricing page](https://openai.com/pricing) and find:
- Input: $10.00 per 1M tokens
- Output: $30.00 per 1M tokens

## Step 2: Add to pricing.ts
Open `src/data/pricing.ts` and find the OpenAI section:

```typescript
// OpenAI Models
{
  id: 'gpt-4o',
  name: 'GPT-4o',
  provider: 'OpenAI',
  inputPricePer1M: 2.50,
  outputPricePer1M: 10.00,
},
{
  id: 'gpt-4o-mini',
  name: 'GPT-4o Mini',
  provider: 'OpenAI',
  inputPricePer1M: 0.15,
  outputPricePer1M: 0.60,
},
// ... existing models ...

// ADD YOUR NEW MODEL HERE:
{
  id: 'gpt-4-turbo-2024-04-09',
  name: 'GPT-4 Turbo (2024-04-09)',
  provider: 'OpenAI',
  inputPricePer1M: 10.00,
  outputPricePer1M: 30.00,
},
```

## Step 3: Validate Your Changes
Run the validation script to check for issues:

```bash
npm run validate
```

## Step 4: Test Locally
Start the development server and test your new model:

```bash
npm run dev
```

1. Open the calculator
2. Select "OpenAI" as provider
3. Look for "GPT-4 Turbo (2024-04-09)" in the model dropdown
4. Verify pricing displays correctly
5. Test cost calculations

## Step 5: Submit Pull Request
Create a PR with:
- Model details
- Official pricing source
- Confirmation of testing

## Common Mistakes to Avoid

❌ **Wrong ID format:**
```typescript
id: 'GPT-4-Turbo',  // Wrong: uppercase, spaces
```

✅ **Correct ID format:**
```typescript
id: 'gpt-4-turbo',  // Correct: lowercase, hyphens/periods
```

❌ **Inconsistent provider name:**
```typescript
provider: 'openai',  // Wrong: lowercase
```

✅ **Consistent provider name:**
```typescript
provider: 'OpenAI',  // Correct: matches existing
```

❌ **Too many decimal places:**
```typescript
inputPricePer1M: 10.000,  // Wrong: 3 decimals
```

✅ **Appropriate precision:**
```typescript
inputPricePer1M: 10.00,  // Correct: 2 decimals
```
