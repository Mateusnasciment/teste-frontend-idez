import type { TransactionCategory, TransactionType, MerchantPattern } from '@modules/transactions/types';

const CATEGORY_KEYWORDS: Record<TransactionCategory, string[]> = {
  salary: ['salário', 'salario', 'pagamento', 'contracheque', 'holerite', 'provento'],
  freelance: ['freelance', 'bico', 'serviço', 'projeto', 'consulta', 'honorários'],
  investment: ['investimento', 'dividendo', 'juro', 'rendimento', 'ação', 'fundo', 'cdb', 'tesouro'],
  transfer: ['transferência', 'pix', 'ted', 'doc', 'saque', 'depósito', 'empréstimo'],
  housing: ['aluguel', 'condomínio', 'iptu', 'manutenção', 'reparo', 'moradia', 'casa'],
  food: ['restaurante', 'lanchonete', 'mercado', 'padaria', 'alimentação', 'comida', 'ifood', 'uber eats'],
  transport: ['uber', '99', 'taxi', 'combustível', 'gasolina', 'etanol', 'estacionamento', 'pedágio', 'ônibus', 'metrô'],
  entertainment: ['cinema', 'teatro', 'show', 'parque', 'jogo', 'streaming', 'netflix', 'spotify', 'youtube', 'lazeres'],
  health: ['farmácia', 'médico', 'hospital', 'clínica', 'exame', 'consulta', 'plano de saúde', 'odontológico'],
  utilities: ['energia', 'água', 'luz', 'gás', 'internet', 'telefone', 'celular', 'tv a cabo'],
  shopping: ['compra', 'loja', 'shopping', 'roupa', 'calçado', 'eletrônico', 'móvel', 'amazon', 'mercadolivre'],
  education: ['escola', 'faculdade', 'universidade', 'curso', 'livro', 'material didático', 'mensalidade'],
  insurance: ['seguro', 'previdência', 'aposentadoria', 'capitalização'],
  other: ['outro', 'diverso', 'não identificado'],
};

const MERCHANT_CATEGORIES: Record<string, { category: TransactionCategory; type: TransactionType }> = {
  'uber': { category: 'transport', type: 'expense' },
  '99': { category: 'transport', type: 'expense' },
  'ifood': { category: 'food', type: 'expense' },
  'netflix': { category: 'entertainment', type: 'expense' },
  'spotify': { category: 'entertainment', type: 'expense' },
  'amazon': { category: 'shopping', type: 'expense' },
  'mercadolivre': { category: 'shopping', type: 'expense' },
  'shell': { category: 'transport', type: 'expense' },
  'petrobras': { category: 'transport', type: 'expense' },
  'carrefour': { category: 'food', type: 'expense' },
  'extra': { category: 'food', type: 'expense' },
  'paodeacucar': { category: 'food', type: 'expense' },
  'farmacia': { category: 'health', type: 'expense' },
  'drogasil': { category: 'health', type: 'expense' },
  'drogaraia': { category: 'health', type: 'expense' },
};

let learnedPatterns: MerchantPattern[] = [];

const loadLearnedPatterns = (): void => {
  try {
    const stored = localStorage.getItem('merchant_patterns');
    if (stored) {
      learnedPatterns = JSON.parse(stored);
    }
  } catch (error) {
    console.error('[CategorizationService] Erro ao carregar padrões:', error);
  }
};

const saveLearnedPattern = (pattern: MerchantPattern): void => {
  try {
    learnedPatterns.push(pattern);
    localStorage.setItem('merchant_patterns', JSON.stringify(learnedPatterns));
  } catch (error) {
    console.error('[CategorizationService] Erro ao salvar padrão:', error);
  }
};

export const categorizationService = {
  categorizeMerchant(merchantName: string): { category: TransactionCategory; type: TransactionType } | null {
    const normalized = merchantName.toLowerCase().trim();

    for (const [merchant, mapping] of Object.entries(MERCHANT_CATEGORIES)) {
      if (normalized.includes(merchant)) {
        return mapping;
      }
    }

    for (const pattern of learnedPatterns) {
      if (normalized.includes(pattern.merchantName.toLowerCase())) {
        return { category: pattern.suggestedCategory, type: pattern.suggestedType };
      }
    }

    return null;
  },

  categorizeByDescription(description: string): TransactionCategory {
    const normalized = description.toLowerCase();

    for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
      for (const keyword of keywords) {
        if (normalized.includes(keyword)) {
          return category as TransactionCategory;
        }
      }
    }

    return 'other';
  },

  autoCategorizeTransaction(
    merchantName?: string,
    description?: string
  ): { category: TransactionCategory; confidence: number } {
    if (merchantName) {
      const merchantResult = this.categorizeMerchant(merchantName);
      if (merchantResult) {
        return { category: merchantResult.category, confidence: 0.9 };
      }
    }

    if (description) {
      const category = this.categorizeByDescription(description);
      if (category !== 'other') {
        return { category, confidence: 0.7 };
      }
    }

    return { category: 'other', confidence: 0.3 };
  },

  learnMerchantPattern(merchantName: string, category: TransactionCategory): void {
    const pattern: MerchantPattern = {
      merchantName: merchantName.toLowerCase(),
      suggestedCategory: category,
      suggestedType: 'expense',
      confidence: 0.8,
      usageCount: 1,
    };

    saveLearnedPattern(pattern);
  },

  resetLearnedPatterns(): void {
    learnedPatterns = [];
    localStorage.removeItem('merchant_patterns');
  },

  getLearnedPatterns(): MerchantPattern[] {
    return [...learnedPatterns];
  },
};

loadLearnedPatterns();
