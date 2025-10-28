import { createFileRoute } from '@tanstack/react-router'
import { useState, useMemo } from 'react'
import { pricingData, providers, type ModelPricing } from '../data/pricing'

export const Route = createFileRoute('/')({
  component: CostCalculator,
})

function CostCalculator() {
  const [inputMode, setInputMode] = useState<'tokens' | 'text' | 'paste'>('tokens')
  const [inputTokens, setInputTokens] = useState<string>('')
  const [outputTokens, setOutputTokens] = useState<string>('')
  const [inputTextLength, setInputTextLength] = useState<string>('')
  const [outputTextLength, setOutputTextLength] = useState<string>('')
  const [inputText, setInputText] = useState<string>('')
  const [outputText, setOutputText] = useState<string>('')
  const [selectedProvider, setSelectedProvider] = useState<string>('')
  const [selectedModel, setSelectedModel] = useState<string>('')

  // Filter models by selected provider
  const filteredModels = useMemo(() => {
    if (!selectedProvider) return pricingData
    return pricingData.filter(model => model.provider === selectedProvider)
  }, [selectedProvider])

  // Get the selected model data
  const selectedModelData = useMemo(() => {
    return pricingData.find(model => model.id === selectedModel)
  }, [selectedModel])

  // Helper function to estimate tokens from text length
  // Rough approximation: ~4 characters per token for English text
  const estimateTokensFromLength = (textLength: number): number => {
    return Math.ceil(textLength / 4)
  }

  // Calculate costs
  const costs = useMemo(() => {
    if (!selectedModelData) {
      return null
    }

    let inputCount: number
    let outputCount: number

    if (inputMode === 'tokens') {
      if (!inputTokens || !outputTokens) {
        return null
      }
      inputCount = parseInt(inputTokens)
      outputCount = parseInt(outputTokens)
    } else if (inputMode === 'text') {
      if (!inputTextLength || !outputTextLength) {
        return null
      }
      const inputLength = parseInt(inputTextLength)
      const outputLength = parseInt(outputTextLength)
      
      if (isNaN(inputLength) || isNaN(outputLength) || inputLength < 0 || outputLength < 0) {
        return null
      }
      
      inputCount = estimateTokensFromLength(inputLength)
      outputCount = estimateTokensFromLength(outputLength)
    } else { // paste mode
      if (!inputText || !outputText) {
        return null
      }
      
      inputCount = estimateTokensFromLength(inputText.length)
      outputCount = estimateTokensFromLength(outputText.length)
    }

    if (isNaN(inputCount) || isNaN(outputCount) || inputCount < 0 || outputCount < 0) {
      return null
    }

    const inputCost = (inputCount / 1_000_000) * selectedModelData.inputPricePer1M
    const outputCost = (outputCount / 1_000_000) * selectedModelData.outputPricePer1M
    const totalCost = inputCost + outputCost

    return {
      inputCost,
      outputCost,
      totalCost,
      perRequest: totalCost,
      per1000Requests: totalCost * 1000,
      per1MRequests: totalCost * 1_000_000,
      inputTokens: inputCount,
      outputTokens: outputCount,
    }
  }, [selectedModelData, inputMode, inputTokens, outputTokens, inputTextLength, outputTextLength, inputText, outputText, estimateTokensFromLength])

  const handleProviderChange = (provider: string) => {
    setSelectedProvider(provider)
    setSelectedModel('') // Reset model selection when provider changes
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>AI Cost Calculator</h1>
        <p style={styles.subtitle}>
          Estimate API costs for AI and LLM models
        </p>

        <div style={styles.form}>
          {/* Input Mode Toggle */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Input Mode</label>
            <div style={styles.toggleContainer}>
              <button
                type="button"
                onClick={() => setInputMode('tokens')}
                style={{
                  ...styles.toggleButton,
                  ...(inputMode === 'tokens' ? styles.toggleButtonActive : {})
                }}
              >
                Token Count
              </button>
              <button
                type="button"
                onClick={() => setInputMode('text')}
                style={{
                  ...styles.toggleButton,
                  ...(inputMode === 'text' ? styles.toggleButtonActive : {})
                }}
              >
                Text Length
              </button>
              <button
                type="button"
                onClick={() => setInputMode('paste')}
                style={{
                  ...styles.toggleButton,
                  ...(inputMode === 'paste' ? styles.toggleButtonActive : {})
                }}
              >
                Paste Text
              </button>
            </div>
          </div>

          {/* Input Fields - Tokens Mode */}
          {inputMode === 'tokens' && (
            <>
              <div style={styles.formGroup}>
                <label style={styles.label} htmlFor="inputTokens">
                  Estimated Input Tokens
                </label>
                <input
                  id="inputTokens"
                  type="number"
                  min="0"
                  value={inputTokens}
                  onChange={(e) => setInputTokens(e.target.value)}
                  placeholder="e.g., 1000"
                  style={styles.input}
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label} htmlFor="outputTokens">
                  Estimated Output Tokens
                </label>
                <input
                  id="outputTokens"
                  type="number"
                  min="0"
                  value={outputTokens}
                  onChange={(e) => setOutputTokens(e.target.value)}
                  placeholder="e.g., 500"
                  style={styles.input}
                />
              </div>
            </>
          )}

          {/* Input Fields - Text Length Mode */}
          {inputMode === 'text' && (
            <>
              <div style={styles.formGroup}>
                <label style={styles.label} htmlFor="inputTextLength">
                  Input Text Length (characters)
                </label>
                <input
                  id="inputTextLength"
                  type="number"
                  min="0"
                  value={inputTextLength}
                  onChange={(e) => setInputTextLength(e.target.value)}
                  placeholder="e.g., 4000"
                  style={styles.input}
                />
                <div style={styles.helpText}>
                  ~{inputTextLength ? estimateTokensFromLength(parseInt(inputTextLength) || 0) : 0} tokens estimated
                </div>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label} htmlFor="outputTextLength">
                  Output Text Length (characters)
                </label>
                <input
                  id="outputTextLength"
                  type="number"
                  min="0"
                  value={outputTextLength}
                  onChange={(e) => setOutputTextLength(e.target.value)}
                  placeholder="e.g., 2000"
                  style={styles.input}
                />
                <div style={styles.helpText}>
                  ~{outputTextLength ? estimateTokensFromLength(parseInt(outputTextLength) || 0) : 0} tokens estimated
                </div>
              </div>
            </>
          )}

          {/* Input Fields - Paste Text Mode */}
          {inputMode === 'paste' && (
            <>
              <div style={styles.formGroup}>
                <label style={styles.label} htmlFor="inputText">
                  Input Text
                </label>
                <textarea
                  id="inputText"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Paste your input text here..."
                  style={styles.textarea}
                  rows={6}
                />
                <div style={styles.textStats}>
                  <span>{inputText.length.toLocaleString()} characters</span>
                  <span>~{estimateTokensFromLength(inputText.length).toLocaleString()} tokens estimated</span>
                </div>
                {inputText && (
                  <button
                    type="button"
                    onClick={() => setInputText('')}
                    style={styles.clearButton}
                  >
                    Clear Input Text
                  </button>
                )}
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label} htmlFor="outputText">
                  Expected Output Text
                </label>
                <textarea
                  id="outputText"
                  value={outputText}
                  onChange={(e) => setOutputText(e.target.value)}
                  placeholder="Paste your expected output text here..."
                  style={styles.textarea}
                  rows={6}
                />
                <div style={styles.textStats}>
                  <span>{outputText.length.toLocaleString()} characters</span>
                  <span>~{estimateTokensFromLength(outputText.length).toLocaleString()} tokens estimated</span>
                </div>
                {outputText && (
                  <button
                    type="button"
                    onClick={() => setOutputText('')}
                    style={styles.clearButton}
                  >
                    Clear Output Text
                  </button>
                )}
              </div>
            </>
          )}

          {/* Provider Selection */}
          <div style={styles.formGroup}>
            <label style={styles.label} htmlFor="provider">
              Provider
            </label>
            <select
              id="provider"
              value={selectedProvider}
              onChange={(e) => handleProviderChange(e.target.value)}
              style={styles.select}
            >
              <option value="">All Providers</option>
              {providers.map((provider) => (
                <option key={provider} value={provider}>
                  {provider}
                </option>
              ))}
            </select>
          </div>

          {/* Model Selection */}
          <div style={styles.formGroup}>
            <label style={styles.label} htmlFor="model">
              Model
            </label>
            <select
              id="model"
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              style={styles.select}
            >
              <option value="">Select a model</option>
              {filteredModels.map((model) => (
                <option key={model.id} value={model.id}>
                  {model.provider} - {model.name}
                </option>
              ))}
            </select>
          </div>

          {/* Model Pricing Info */}
          {selectedModelData && (
            <div style={styles.pricingInfo}>
              <h3 style={styles.pricingTitle}>Pricing Information</h3>
              <div style={styles.pricingGrid}>
                <div style={styles.pricingItem}>
                  <span style={styles.pricingLabel}>Input:</span>
                  <span style={styles.pricingValue}>
                    ${selectedModelData.inputPricePer1M.toFixed(2)} / 1M tokens
                  </span>
                </div>
                <div style={styles.pricingItem}>
                  <span style={styles.pricingLabel}>Output:</span>
                  <span style={styles.pricingValue}>
                    ${selectedModelData.outputPricePer1M.toFixed(2)} / 1M tokens
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Cost Results */}
          {costs && (
            <div style={styles.results}>
              <h2 style={styles.resultsTitle}>Estimated Costs</h2>

              <div style={styles.costGrid}>
                <div style={styles.costCard}>
                  <div style={styles.costLabel}>Per Request</div>
                  <div style={styles.costValue}>
                    ${costs.perRequest.toFixed(6)}
                  </div>
                </div>

                <div style={styles.costCard}>
                  <div style={styles.costLabel}>1,000 Requests</div>
                  <div style={styles.costValue}>
                    ${costs.per1000Requests.toFixed(4)}
                  </div>
                </div>

                <div style={styles.costCard}>
                  <div style={styles.costLabel}>1M Requests</div>
                  <div style={styles.costValue}>
                    ${costs.per1MRequests.toFixed(2)}
                  </div>
                </div>
              </div>

              <div style={styles.breakdown}>
                <h3 style={styles.breakdownTitle}>Cost Breakdown</h3>
                {(inputMode === 'text' || inputMode === 'paste') && (
                  <div style={styles.tokenInfo}>
                    {inputMode === 'paste' && (
                      <>
                        <div style={styles.tokenInfoItem}>
                          <span>Input Characters:</span>
                          <span>{inputText.length.toLocaleString()}</span>
                        </div>
                        <div style={styles.tokenInfoItem}>
                          <span>Output Characters:</span>
                          <span>{outputText.length.toLocaleString()}</span>
                        </div>
                      </>
                    )}
                    <div style={styles.tokenInfoItem}>
                      <span>Estimated Input Tokens:</span>
                      <span>{costs.inputTokens.toLocaleString()}</span>
                    </div>
                    <div style={styles.tokenInfoItem}>
                      <span>Estimated Output Tokens:</span>
                      <span>{costs.outputTokens.toLocaleString()}</span>
                    </div>
                  </div>
                )}
                <div style={styles.breakdownItem}>
                  <span>Input Cost:</span>
                  <span>${costs.inputCost.toFixed(6)}</span>
                </div>
                <div style={styles.breakdownItem}>
                  <span>Output Cost:</span>
                  <span>${costs.outputCost.toFixed(6)}</span>
                </div>
                <div style={{...styles.breakdownItem, ...styles.breakdownTotal}}>
                  <span>Total Cost:</span>
                  <span>${costs.totalCost.toFixed(6)}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer style={styles.footer}>
        Add new models <a href="https://github.com/HarjjotSinghh/ai-cost-calculator" style={styles.footerLink} target="_blank" rel="noopener noreferrer">by clicking here</a>
        <br></br>
          Developed with <span>❤️</span> by <a href="https://harjot.co" style={styles.footerLink} target="_blank" rel="noopener noreferrer">Harjot Singh Rana</a>
        </footer>
      </div>
    </div>
  )
}

const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px',
  } as React.CSSProperties,
  card: {
    background: 'white',
    borderRadius: '16px',
    padding: '40px',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
  } as React.CSSProperties,
  title: {
    fontSize: '2.5rem',
    fontWeight: '700',
    marginBottom: '10px',
    color: '#1a202c',
    textAlign: 'center',
  } as React.CSSProperties,
  subtitle: {
    fontSize: '1.1rem',
    color: '#718096',
    textAlign: 'center',
    marginBottom: '40px',
  } as React.CSSProperties,
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  } as React.CSSProperties,
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  } as React.CSSProperties,
  label: {
    fontSize: '0.9rem',
    fontWeight: '600',
    color: '#2d3748',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  } as React.CSSProperties,
  input: {
    padding: '12px 16px',
    fontSize: '1rem',
    border: '2px solid #e2e8f0',
    borderRadius: '8px',
    transition: 'border-color 0.2s',
    outline: 'none',
  } as React.CSSProperties,
  select: {
    padding: '12px 16px',
    fontSize: '1rem',
    border: '2px solid #e2e8f0',
    borderRadius: '8px',
    backgroundColor: 'white',
    cursor: 'pointer',
    transition: 'border-color 0.2s',
    outline: 'none',
  } as React.CSSProperties,
  toggleContainer: {
    display: 'flex',
    gap: '4px',
    background: '#f7fafc',
    padding: '4px',
    borderRadius: '8px',
    border: '2px solid #e2e8f0',
  } as React.CSSProperties,
  toggleButton: {
    flex: '1',
    padding: '8px 16px',
    fontSize: '0.9rem',
    fontWeight: '500',
    border: 'none',
    borderRadius: '6px',
    backgroundColor: 'transparent',
    color: '#718096',
    cursor: 'pointer',
    transition: 'all 0.2s',
    outline: 'none',
  } as React.CSSProperties,
  toggleButtonActive: {
    backgroundColor: 'white',
    color: '#2d3748',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  } as React.CSSProperties,
  helpText: {
    fontSize: '0.8rem',
    color: '#718096',
    marginTop: '4px',
    fontStyle: 'italic',
  } as React.CSSProperties,
  tokenInfo: {
    background: 'rgba(255, 255, 255, 0.05)',
    padding: '12px',
    borderRadius: '6px',
    marginBottom: '12px',
  } as React.CSSProperties,
  tokenInfoItem: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '4px 0',
    fontSize: '0.9rem',
    opacity: '0.9',
  } as React.CSSProperties,
  textarea: {
    padding: '12px 16px',
    fontSize: '1rem',
    border: '2px solid #e2e8f0',
    borderRadius: '8px',
    transition: 'border-color 0.2s',
    outline: 'none',
    resize: 'vertical',
    minHeight: '120px',
    fontFamily: 'inherit',
    lineHeight: '1.5',
  } as React.CSSProperties,
  textStats: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.8rem',
    color: '#718096',
    marginTop: '8px',
    padding: '4px 8px',
    background: '#f7fafc',
    borderRadius: '4px',
  } as React.CSSProperties,
  clearButton: {
    marginTop: '8px',
    padding: '6px 12px',
    fontSize: '0.8rem',
    backgroundColor: '#fed7d7',
    color: '#c53030',
    border: '1px solid #feb2b2',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'all 0.2s',
    outline: 'none',
  } as React.CSSProperties,
  pricingInfo: {
    background: '#f7fafc',
    padding: '20px',
    borderRadius: '8px',
    marginTop: '8px',
  } as React.CSSProperties,
  pricingTitle: {
    fontSize: '1rem',
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: '12px',
  } as React.CSSProperties,
  pricingGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '12px',
  } as React.CSSProperties,
  pricingItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  } as React.CSSProperties,
  pricingLabel: {
    fontSize: '0.85rem',
    color: '#718096',
    fontWeight: '500',
  } as React.CSSProperties,
  pricingValue: {
    fontSize: '0.95rem',
    color: '#2d3748',
    fontWeight: '600',
  } as React.CSSProperties,
  results: {
    marginTop: '32px',
    padding: '24px',
    background: 'linear-gradient(135deg,rgb(242, 92, 59) 0%,rgb(248, 158, 47))',
    borderRadius: '12px',
    color: 'white',
  } as React.CSSProperties,
  resultsTitle: {
    fontSize: '1.5rem',
    fontWeight: '700',
    marginBottom: '20px',
    textAlign: 'center',
  } as React.CSSProperties,
  costGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '16px',
    marginBottom: '24px',
  } as React.CSSProperties,
  costCard: {
    background: 'rgba(255, 255, 255, 0.1)',
    padding: '16px',
    borderRadius: '8px',
    textAlign: 'center',
    backdropFilter: 'blur(10px)',
  } as React.CSSProperties,
  costLabel: {
    fontSize: '0.85rem',
    opacity: '0.9',
    marginBottom: '8px',
    fontWeight: '500',
  } as React.CSSProperties,
  costValue: {
    fontSize: '1.4rem',
    fontWeight: '700',
  } as React.CSSProperties,
  breakdown: {
    background: 'rgba(255, 255, 255, 0.1)',
    padding: '20px',
    borderRadius: '8px',
    backdropFilter: 'blur(10px)',
  } as React.CSSProperties,
  breakdownTitle: {
    fontSize: '1.1rem',
    fontWeight: '600',
    marginBottom: '12px',
  } as React.CSSProperties,
  breakdownItem: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '8px 0',
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
  } as React.CSSProperties,
  breakdownTotal: {
    marginTop: '8px',
    paddingTop: '12px',
    borderTop: '2px solid rgba(255, 255, 255, 0.1)',
    borderBottom: 'none',
    fontWeight: '700',
    fontSize: '1.1rem',
  } as React.CSSProperties,
  // Footer styles below
  footer: {
    marginTop: '32px',
    paddingTop: '16px',
    textAlign: 'center',
    fontSize: '0.96rem',
    color: '#718096',
    borderTop: '1px solid #e2e8f0',
    letterSpacing: '0.03em',
  } as React.CSSProperties,
  heart: {
    color: '#e53e3e',
    fontWeight: 700,
    margin: '0 2px',
    fontSize: '1.05em',
  } as React.CSSProperties,
  footerLink: {
    color: '#667eea',
    textDecoration: 'none',
    fontWeight: '600',
    marginLeft: '3px'
  } as React.CSSProperties,
}
