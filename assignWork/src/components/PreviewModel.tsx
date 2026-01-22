import React from 'react';
import { X, Download, FileText } from 'lucide-react';

interface PreviewModalProps {
  fileUrl: string;
  onClose: () => void;
}

const PreviewModal: React.FC<PreviewModalProps> = ({ fileUrl, onClose }) => {
  const ext = fileUrl.split('.').pop()?.toLowerCase();
  
  // 1. Define supported types
  const isImg = ['jpg', 'jpeg', 'png', 'gif'].includes(ext || '');
  const isPdf = ['pdf'].includes(ext || '');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-in fade-in">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl h-[85vh] flex flex-col overflow-hidden relative">
        
        {/* Header */}
        <div className="p-4 border-b flex justify-between items-center bg-slate-50">
          <h3 className="font-bold text-slate-700 flex items-center gap-2">
            <FileText className="h-5 w-5 text-indigo-600"/> File Preview
          </h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition">
            <X className="h-5 w-5 text-slate-500"/>
          </button>
        </div>

        {/* Content Logic */}
        <div className="flex-1 bg-slate-200 p-2 overflow-hidden relative flex items-center justify-center">
          {isImg ? (
            <img src={fileUrl} alt="Preview" className="max-w-full max-h-full object-contain rounded shadow-lg" />
          ) : isPdf ? (
            <iframe src={fileUrl} className="w-full h-full bg-white rounded shadow-sm" title="PDF Preview"></iframe>
          ) : (
            // Fallback for Word/Excel/Zip
            <div className="text-center p-8 bg-white rounded-xl shadow-sm">
                <FileText className="h-16 w-16 text-slate-300 mx-auto mb-4"/>
                <p className="text-lg font-semibold text-slate-700">Preview not available</p>
                <p className="text-slate-500 mb-6">This file type (.{ext}) cannot be viewed in the browser.</p>
                <a href={fileUrl} download className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-bold">
                    Download to View
                </a>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 border-t bg-white flex justify-end">
          <a href={fileUrl} download target="_blank" rel="noreferrer" className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-indigo-700 flex items-center gap-2">
            <Download className="h-4 w-4"/> Download Original
          </a>
        </div>
      </div>
    </div>
  );
};

export default PreviewModal;