import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { AceAnalysisResult } from '../services/geminiService';
import { INITIAL_INDICATORS } from '../data/initialIndicators';

interface DataContextType {
  customIndicators: Map<string, AceAnalysisResult>;
  addIndicators: (data: any[]) => void;
  clearIndicators: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [customIndicators, setCustomIndicators] = useState<Map<string, AceAnalysisResult>>(new Map());

  const processAndAddIndicators = (rows: any[], currentMap: Map<string, AceAnalysisResult>) => {
    const newMap = new Map(currentMap);
    rows.forEach(row => {
      const name = row['指标名称'] || row['Indicator Name'];
      if (name) {
        const originalDesc = row['第一段：原始描述'] || row['原始描述'] || "暂无描述";
        const enhancedDesc = row['第二段：强化描述'] || row['强化描述'] || "暂无描述";
        const examplesRaw = row['第三段：正反样例'] || row['正反样例'] || "";
        
        let positive = "";
        let negative = "";
        
        if (examplesRaw) {
          const posMatch = examplesRaw.match(/(?:正确案例|正面样例|Positive)[\d]*[:：]?\s*([\s\S]*?)(?=(?:错误案例|反面样例|Negative|错误示例)[\d]*[:：]?|$)/i);
          const negMatch = examplesRaw.match(/(?:错误案例|反面样例|Negative|错误示例)[\d]*[:：]?\s*([\s\S]*?)(?=(?:正确案例|正面样例|Positive)[\d]*[:：]?|$)/i);
          
          if (posMatch && posMatch[1].trim()) positive = posMatch[1].trim();
          if (negMatch && negMatch[1].trim()) negative = negMatch[1].trim();
          
          if (!positive && !negative) {
            positive = examplesRaw;
            negative = "暂无反面样例";
          } else {
            if (!positive) positive = "暂无正面样例";
            if (!negative) negative = "暂无反面样例";
          }
        } else {
          positive = "暂无正面样例";
          negative = "暂无反面样例";
        }

        newMap.set(name.trim(), {
          originalDescription: originalDesc,
          enhancedDescription: enhancedDesc,
          examples: { positive, negative }
        });
      }
    });
    return newMap;
  };

  useEffect(() => {
    setCustomIndicators(prev => processAndAddIndicators(INITIAL_INDICATORS, prev));
  }, []);

  const addIndicators = (data: any[]) => {
    setCustomIndicators(prev => processAndAddIndicators(data, prev));
  };
  const clearIndicators = () => setCustomIndicators(new Map());

  return (
    <DataContext.Provider value={{ customIndicators, addIndicators, clearIndicators }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) throw new Error('useData must be used within a DataProvider');
  return context;
};
