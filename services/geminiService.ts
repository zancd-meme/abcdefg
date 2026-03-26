import { QWEN_CONFIG } from '../qwenConfig';

export interface AceAnalysisResult {
  originalDescription: string;
  enhancedDescription: string;
  examples: { positive: string; negative: string; };
}

export interface DetailedIndicatorConfig {
  definition: { standardName: string; description: string; industry: string; };
  extractionRules: {
    keywords: string[];
    searchScope: string;
    dataType: string;
    format: string;
    unit: string;
    formula?: string;
  };
  flags: { isListedCo: boolean; isBondIssuer: boolean; forceRawOutput: boolean; };
}

export interface ExtractionResult {
  value: string;
  confidence: number;
  sourceSnippet: string;
  reasoning: string;
}

const getFallbackData = (keyword: string): AceAnalysisResult => {
  const k = keyword.toLowerCase();
  if (k.includes("收") || k.includes("利润") || k.includes("资产") || k.includes("率") || k.includes("比") || k.includes("债")) {
    return {
      originalDescription: `指企业在一定会计期间的经营成果，通常指${keyword}。该指标需严格遵循《企业会计准则》及公司财务报表附注中的定义。`,
      enhancedDescription: `定位路径：查找“财务报表”中的“合并利润表”或“资产负债表”。关键词：${keyword}、本期金额、期末余额。逻辑：优先提取合并报表数据。`,
      examples: {
        positive: `正确提取年报 P56 合并利润表中“${keyword}”行对应的本期数值。`,
        negative: `错误提取了母公司口径数据，或误将“同比增幅”百分比作为绝对值录入。`
      }
    };
  } else if (k.includes("排放") || k.includes("碳") || k.includes("水") || k.includes("电") || k.includes("能耗")) {
    return {
      originalDescription: "指报告主体在特定时期内因运营产生的相关环境绩效总量，需依据 GRI 或 GHG Protocol 标准进行核算。",
      enhancedDescription: "定位路径：查找“社会责任报告”或“ESG报告”中的环境绩效表。注意单位换算。",
      examples: {
        positive: "直接提取表格中“范围一排放量”对应的数值 5,230 tCO2e。",
        negative: "错误将“碳排放强度”作为排放总量录入，或单位未统一。"
      }
    };
  } else {
    return {
      originalDescription: `针对“${keyword}”的业务定义。该指标通常用于衡量企业在特定维度的合规性或绩效表现。`,
      enhancedDescription: `建议在文档全文搜索关键词“${keyword}”。关注段落标题及附近的数值型数据。`,
      examples: {
        positive: `精准定位到相关章节，提取出明确的数值或状态描述：“${keyword}为 98.5%”。`,
        negative: `提取了不相关的同名指标，或截取了预测性/计划性的描述而非实际发生值。`
      }
    };
  }
};

export const callQwenAI = async (systemPrompt: string, userPrompt: string, jsonMode: boolean = true): Promise<string> => {
  const apiKey = QWEN_CONFIG.apiKey;
  if (!apiKey || apiKey === "在此填入你的 API Key") {
    console.warn("Qwen API Key is missing or default. Please configure it in qwenConfig.ts or .env");
    // Fallback to mock/error or just throw
    // For demo purposes, maybe we should just throw so the UI shows error/fallback
    throw new Error("API Key configuration missing");
  }
  try {
    const response = await fetch(QWEN_CONFIG.baseUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: QWEN_CONFIG.model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        response_format: jsonMode ? { type: "json_object" } : undefined,
        temperature: 0.1
      })
    });
    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(`Qwen API Error: ${response.status} ${errData.error?.message || response.statusText}`);
    }
    const data = await response.json();
    let content = data.choices?.[0]?.message?.content || '';
    if (jsonMode) content = content.replace(/```json\n?|\n?```/g, '').trim();
    return content;
  } catch (error) {
    console.error("Call Qwen AI Failed:", error);
    throw error;
  }
};

export const analyzeIndicatorWithGemini = async (indicatorName: string): Promise<AceAnalysisResult> => {
  const systemInstruction = `
    你是一个专业的金融与数据分析专家。基于"ACE"架构，为用户输入的指标名称生成精准的"三段式描述"。
    JSON 结构: { "originalDescription": "...", "enhancedDescription": "...", "examples": { "positive": "...", "negative": "..." } }
    请始终使用中文，仅返回 JSON。`;
  try {
    const text = await callQwenAI(systemInstruction, `请分析指标："${indicatorName}"`);
    return JSON.parse(text) as AceAnalysisResult;
  } catch (error) {
    console.warn("Qwen API Error, using fallback:", error);
    return getFallbackData(indicatorName);
  }
};

export const generateDetailedIndicatorConfig = async (
  name: string,
  desc: string,
  type: string
): Promise<DetailedIndicatorConfig> => {
  const systemInstruction = `You are the Configuration Engine of Xer. Convert the user's indicator request into a machine-readable extraction configuration JSON.
  Language: Chinese for values, keys in English.
  Output JSON Schema:
  {
    "definition": { "standardName": "...", "description": "...", "industry": "..." },
    "extractionRules": { "keywords": [], "searchScope": "...", "dataType": "...", "format": "...", "unit": "...", "formula": "" },
    "flags": { "isListedCo": boolean, "isBondIssuer": boolean, "forceRawOutput": boolean }
  }
  ONLY return the JSON string.`;
  try {
    const text = await callQwenAI(
      systemInstruction,
      `Generate a detailed extraction configuration for the indicator: "${name}". User description: "${desc}". Type: "${type}".`
    );
    return JSON.parse(text);
  } catch (e) {
    console.error(e);
    // Fallback config if API fails
    return {
        definition: { standardName: name, description: desc || "Auto-generated config", industry: "General" },
        extractionRules: { keywords: [name], searchScope: "Full Text", dataType: type, format: "Raw", unit: "N/A" },
        flags: { isListedCo: true, isBondIssuer: false, forceRawOutput: false }
    };
  }
};

export const extractDataWithConfig = async (
  fileContent: string,
  config: DetailedIndicatorConfig
): Promise<ExtractionResult> => {
  const systemInstruction = `You are an expert data extractor. Extract the value for the configured indicator from the provided text.
  Return ONLY a JSON object: { "value": "...", "confidence": 0.0-1.0, "sourceSnippet": "...", "reasoning": "..." }`;
  const userPrompt = `Configuration: ${JSON.stringify(config)}\n\nText Content:\n"""\n${fileContent.substring(0, 15000)}\n"""`;
  try {
    const text = await callQwenAI(systemInstruction, userPrompt);
    return JSON.parse(text);
  } catch (e) {
    console.error(e);
    // Fallback result
    return {
        value: "N/A (API Error)",
        confidence: 0,
        sourceSnippet: "Extraction failed due to API error or missing key.",
        reasoning: "Please check your API Key configuration."
    };
  }
};
