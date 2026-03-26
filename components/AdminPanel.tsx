
import React, { useState, useRef } from 'react';
import { X, Upload, FileSpreadsheet, CheckCircle, AlertCircle, Database, Trash2 } from 'lucide-react';
import * as XLSX from 'xlsx';
import { useData } from '../contexts/DataContext';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ isOpen, onClose }) => {
  const { customIndicators, addIndicators, clearIndicators } = useData();
  const [isDragging, setIsDragging] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    processFile(file);
  };

  const processFile = async (file: File) => {
    try {
      // JSON File Support
      if (file.name.toLowerCase().endsWith('.json')) {
        const text = await file.text();
        const json = JSON.parse(text);
        if (Array.isArray(json)) {
           // Check for required keys in the first item
           const firstItem = json[0];
           if (firstItem && (firstItem['指标名称'] || firstItem['Indicator Name'])) {
              addIndicators(json);
              setUploadStatus('success');
              setMessage(`成功导入 ${json.length} 个指标定义 (JSON)`);
              return;
           } else {
              setUploadStatus('error');
              setMessage('JSON 格式不正确：缺少“指标名称”字段');
              return;
           }
        } else {
           setUploadStatus('error');
           setMessage('JSON 格式不正确：必须是数组格式');
           return;
        }
      }

      // Excel File Support
      const data = await file.arrayBuffer();
      const workbook = XLSX.read(data);
      const worksheet = workbook.Sheets[workbook.SheetNames[0]];
      const jsonData = XLSX.utils.sheet_to_json(worksheet);

      if (jsonData.length === 0) {
        setUploadStatus('error');
        setMessage('文件内容为空或格式不正确');
        return;
      }

      // Check for required columns
      const firstRow = jsonData[0] as any;
      if (!firstRow['指标名称'] && !firstRow['第一段：原始描述']) {
         setUploadStatus('error');
         setMessage('未找到关键列：请确保Excel包含“指标名称”、“第一段：原始描述”等列。');
         return;
      }

      addIndicators(jsonData);
      setUploadStatus('success');
      setMessage(`成功导入 ${jsonData.length} 个指标定义 (Excel)`);
      
    } catch (error) {
      console.error(error);
      setUploadStatus('error');
      setMessage('解析文件失败，请确保是有效的 Excel (.xlsx) 或 JSON (.json) 文件');
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden animate-enter-up flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-slate-900 p-6 flex justify-between items-center text-white">
          <div className="flex items-center space-x-3">
             <div className="p-2 bg-violet-600 rounded-lg">
                <Database size={24}/>
             </div>
             <div>
               <h3 className="text-xl font-bold">Xer 知识库管理后台</h3>
               <p className="text-xs text-slate-400">Knowledge Base Admin</p>
             </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-8 overflow-y-auto">
           
           {/* Stats */}
           <div className="mb-8 grid grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                 <div className="text-slate-500 text-xs font-bold uppercase mb-1">当前生效指标</div>
                 <div className="text-3xl font-bold text-slate-900">{customIndicators.size}</div>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center justify-between">
                 <div>
                    <div className="text-slate-500 text-xs font-bold uppercase mb-1">知识库状态</div>
                    <div className="text-sm font-bold text-emerald-600 flex items-center">
                       <CheckCircle size={14} className="mr-1"/> 运行正常
                    </div>
                 </div>
                 {customIndicators.size > 0 && (
                   <button 
                     onClick={() => { clearIndicators(); setMessage('知识库已清空'); setUploadStatus('idle'); }}
                     className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors"
                     title="清空知识库"
                   >
                      <Trash2 size={18}/>
                   </button>
                 )}
              </div>
           </div>

           {/* Upload Area */}
           <div 
             className={`
               border-2 border-dashed rounded-2xl p-10 text-center transition-all duration-300
               ${isDragging ? 'border-violet-500 bg-violet-50' : 'border-slate-300 hover:border-violet-400 hover:bg-slate-50'}
             `}
             onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
             onDragLeave={() => setIsDragging(false)}
             onDrop={handleDrop}
           >
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                 <FileSpreadsheet size={32}/>
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">上传指标定义文件</h4>
              <p className="text-slate-500 text-sm mb-6">
                 拖拽或点击上传 Excel (.xlsx) 或 JSON (.json) 文件。<br/>
                 支持标准三段式描述结构导入。
              </p>
              
              <input 
                 type="file" 
                 accept=".xlsx, .xls, .csv, .json" 
                 ref={fileInputRef}
                 className="hidden"
                 onChange={handleFileUpload}
              />
              
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="sci-fi-button bg-slate-900 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-lg hover:bg-slate-800"
              >
                 <Upload size={16} className="inline mr-2"/>
                 选择文件
              </button>
           </div>

           {/* Status Message */}
           {uploadStatus !== 'idle' && (
              <div className={`mt-6 p-4 rounded-xl border flex items-start ${
                 uploadStatus === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-red-50 border-red-200 text-red-800'
              }`}>
                 {uploadStatus === 'success' ? <CheckCircle size={20} className="mr-3 mt-0.5 flex-shrink-0"/> : <AlertCircle size={20} className="mr-3 mt-0.5 flex-shrink-0"/>}
                 <div>
                    <div className="font-bold text-sm">{uploadStatus === 'success' ? '导入成功' : '导入失败'}</div>
                    <div className="text-xs mt-1 opacity-90">{message}</div>
                 </div>
              </div>
           )}

           {/* Format Hint */}
           <div className="mt-8 border-t border-slate-100 pt-6">
              <h5 className="text-xs font-bold text-slate-500 uppercase mb-3">支持的表头格式 (EXAMPLE)</h5>
              <div className="overflow-x-auto">
                 <table className="w-full text-[10px] text-left border-collapse">
                    <thead className="bg-slate-100 text-slate-600">
                       <tr>
                          <th className="p-2 border border-slate-200">id</th>
                          <th className="p-2 border border-slate-200">指标名称</th>
                          <th className="p-2 border border-slate-200">第一段：原始描述</th>
                          <th className="p-2 border border-slate-200">第二段：强化描述</th>
                          <th className="p-2 border border-slate-200">第三段：正反样例</th>
                       </tr>
                    </thead>
                    <tbody className="text-slate-500">
                       <tr>
                          <td className="p-2 border border-slate-200">1</td>
                          <td className="p-2 border border-slate-200">备案后投资范围</td>
                          <td className="p-2 border border-slate-200">定义：本指标旨在...</td>
                          <td className="p-2 border border-slate-200">定位路径：优先在...</td>
                          <td className="p-2 border border-slate-200">错误案例：原文中...</td>
                       </tr>
                    </tbody>
                 </table>
              </div>
           </div>

        </div>
      </div>
      <style>{`
        @keyframes slideUpFadeModal {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-enter-up {
          animation: slideUpFadeModal 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
};

export default AdminPanel;
