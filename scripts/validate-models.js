#!/usr/bin/env node

/**
 * Model Data Validator
 * 
 * This script validates the pricing data structure and helps identify
 * potential issues before submitting a pull request.
 * 
 * Usage: node scripts/validate-models.js
 */

import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Type definitions (for reference only - this is JavaScript)
// interface ModelPricing {
//   id: string;
//   name: string;
//   provider: string;
//   inputPricePer1M: number;
//   outputPricePer1M: number;
// }

function validateModelData() {
  const result = {
    isValid: true,
    errors: [],
    warnings: [],
    stats: {
      totalModels: 0,
      providers: [],
      priceRange: {
        minInput: Infinity,
        maxInput: 0,
        minOutput: Infinity,
        maxOutput: 0,
      },
    },
  };

  try {
    // Read the pricing data file
    const pricingFilePath = join(__dirname, '../src/data/pricing.ts');
    const fileContent = readFileSync(pricingFilePath, 'utf-8');
    
    // Extract the pricing data (simple regex-based extraction)
    const pricingDataMatch = fileContent.match(/export const pricingData: ModelPricing\[\] = \[([\s\S]*?)\]/);
    
    if (!pricingDataMatch) {
      result.errors.push('Could not find pricingData array in the file');
      result.isValid = false;
      return result;
    }

    // Parse the data (this is a simplified parser - in a real scenario, you'd use a proper TypeScript parser)
    const models = [];
    const providerSet = new Set();
    
    // Extract model objects using regex
    const modelRegex = /\{\s*id:\s*['"`]([^'"`]+)['"`],\s*name:\s*['"`]([^'"`]+)['"`],\s*provider:\s*['"`]([^'"`]+)['"`],\s*inputPricePer1M:\s*([0-9.]+),\s*outputPricePer1M:\s*([0-9.]+),\s*\}/g;
    
    let match;
    while ((match = modelRegex.exec(pricingDataMatch[1])) !== null) {
      const model = {
        id: match[1],
        name: match[2],
        provider: match[3],
        inputPricePer1M: parseFloat(match[4]),
        outputPricePer1M: parseFloat(match[5]),
      };
      
      models.push(model);
      providerSet.add(model.provider);
      
      // Update price ranges
      result.stats.priceRange.minInput = Math.min(result.stats.priceRange.minInput, model.inputPricePer1M);
      result.stats.priceRange.maxInput = Math.max(result.stats.priceRange.maxInput, model.inputPricePer1M);
      result.stats.priceRange.minOutput = Math.min(result.stats.priceRange.minOutput, model.outputPricePer1M);
      result.stats.priceRange.maxOutput = Math.max(result.stats.priceRange.maxOutput, model.outputPricePer1M);
    }

    result.stats.totalModels = models.length;
    result.stats.providers = Array.from(providerSet).sort();

    // Validation rules
    const idSet = new Set();
    
    for (const model of models) {
      // Check for duplicate IDs
      if (idSet.has(model.id)) {
        result.errors.push(`Duplicate ID found: "${model.id}"`);
        result.isValid = false;
      }
      idSet.add(model.id);
      
      // Check ID format (lowercase, hyphens and periods allowed)
      if (!/^[a-z0-9.-]+$/.test(model.id)) {
        result.errors.push(`Invalid ID format for "${model.id}": should be lowercase with hyphens and periods only`);
        result.isValid = false;
      }
      
      // Check for empty fields
      if (!model.id.trim()) {
        result.errors.push('Found model with empty ID');
        result.isValid = false;
      }
      if (!model.name.trim()) {
        result.errors.push(`Model "${model.id}" has empty name`);
        result.isValid = false;
      }
      if (!model.provider.trim()) {
        result.errors.push(`Model "${model.id}" has empty provider`);
        result.isValid = false;
      }
      
      // Check pricing values
      if (model.inputPricePer1M < 0) {
        result.errors.push(`Model "${model.id}" has negative input price`);
        result.isValid = false;
      }
      if (model.outputPricePer1M < 0) {
        result.errors.push(`Model "${model.id}" has negative output price`);
        result.isValid = false;
      }
      
      // Check for reasonable price ranges
      if (model.inputPricePer1M > 1000) {
        result.warnings.push(`Model "${model.id}" has unusually high input price: $${model.inputPricePer1M}`);
      }
      if (model.outputPricePer1M > 1000) {
        result.warnings.push(`Model "${model.id}" has unusually high output price: $${model.outputPricePer1M}`);
      }
      
      // Check for precision
      const inputDecimals = (model.inputPricePer1M.toString().split('.')[1] || '').length;
      const outputDecimals = (model.outputPricePer1M.toString().split('.')[1] || '').length;
      
      if (model.inputPricePer1M >= 1 && inputDecimals > 2) {
        result.warnings.push(`Model "${model.id}" input price has more than 2 decimal places: $${model.inputPricePer1M}`);
      }
      if (model.outputPricePer1M >= 1 && outputDecimals > 2) {
        result.warnings.push(`Model "${model.id}" output price has more than 2 decimal places: $${model.outputPricePer1M}`);
      }
    }

    // Check for common naming inconsistencies
    const providerVariations = {};
    for (const model of models) {
      const normalized = model.provider.toLowerCase().replace(/\s+/g, '');
      if (!providerVariations[normalized]) {
        providerVariations[normalized] = [];
      }
      if (!providerVariations[normalized].includes(model.provider)) {
        providerVariations[normalized].push(model.provider);
      }
    }
    
    for (const [normalized, variations] of Object.entries(providerVariations)) {
      if (variations.length > 1) {
        result.warnings.push(`Provider name inconsistency detected: ${variations.join(', ')}`);
      }
    }

  } catch (error) {
    result.errors.push(`Error reading file: ${error}`);
    result.isValid = false;
  }

  return result;
}

// Run validation
console.log('🔍 Validating AI Cost Calculator model data...\n');

const result = validateModelData();

// Display results
if (result.isValid) {
  console.log('✅ Validation passed! All models are valid.\n');
} else {
  console.log('❌ Validation failed! Please fix the following errors:\n');
  result.errors.forEach(error => console.log(`  • ${error}`));
  console.log('');
}

if (result.warnings.length > 0) {
  console.log('⚠️  Warnings (please review):\n');
  result.warnings.forEach(warning => console.log(`  • ${warning}`));
  console.log('');
}

// Display statistics
console.log('📊 Statistics:');
console.log(`  • Total models: ${result.stats.totalModels}`);
console.log(`  • Providers: ${result.stats.providers.join(', ')}`);
console.log(`  • Input price range: $${result.stats.priceRange.minInput} - $${result.stats.priceRange.maxInput}`);
console.log(`  • Output price range: $${result.stats.priceRange.minOutput} - $${result.stats.priceRange.maxOutput}`);

// Exit with appropriate code
process.exit(result.isValid ? 0 : 1);
