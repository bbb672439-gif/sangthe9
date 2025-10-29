import React, { useState, useEffect } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { ClipboardIcon } from '../icons/ClipboardIcon';
import { CheckIcon } from '../icons/CheckIcon';
import { SparklesIcon } from '../icons/SparklesIcon';

interface GeneratedContentModalProps {
  isOpen: boolean;
  onClose: () => void; // This will be for "Cancel & Return to Editing"
  onConfirm: (text: string) => void;
  content: string | null;
  isLoading: boolean;
  error: string | null;
}

const GeneratedContentModal: React.FC<GeneratedContentModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  content,
  isLoading,
  error
}) => {
  const [copied, setCopied] = useState(false);
  
  // Reset copied state when modal opens/closes or content changes
  useEffect(() => {
    if (isOpen) {
        setCopied(false);
    }
  }, [isOpen]);

  const handleCopy = () => {
    if (content) {
      navigator.clipboard.writeText(content)
        .then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        })
        .catch(err => console.error('Failed to copy text: ', err));
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Nội dung Sáng tạo" size="xl">
      <div className="min-h-[250px] max-h-[60vh] overflow-y-auto custom-scrollbar pr-4 flex flex-col">
        {isLoading ? (
          <div className="flex justify-center items-center h-full flex-grow py-10">
            <div className="flex flex-col items-center gap-4">
              <SparklesIcon isLoading={true} />
              <p className="text-[#a08cb6] animate-pulse">AI đang tư duy...</p>
            </div>
          </div>
        ) : error ? (
          <div className="flex justify-center items-center h-full flex-grow text-red-400 text-center py-10">
            {error}
          </div>
        ) : content && content.trim() ? (
            <div className="relative bg-black/20 p-4 rounded-lg border border-white/10">
                <button
                    onClick={handleCopy}
                    className="absolute top-2 right-2 p-1.5 bg-gray-700/50 text-white/70 rounded-full hover:bg-gray-600 transition z-10"
                    title={copied ? "Đã sao chép!" : "Sao chép"}
                >
                    {copied ? <CheckIcon /> : <ClipboardIcon />}
                </button>
                <div className="text-base leading-relaxed text-[#e8dff5] pr-8">
                    {content.split('\n').map((p, i) => <p key={i} className="mb-3">{p}</p>)}
                </div>
            </div>
        ) : (
          <div className="flex justify-center items-center h-full flex-grow text-center py-10">
            <div>
              <p className="text-[#a08cb6]">AI không tạo ra nội dung nào.</p>
              <p className="text-sm text-gray-500 mt-2">Vui lòng quay lại và thử với một yêu cầu khác.</p>
            </div>
          </div>
        )}
      </div>
      <div className="flex flex-col-reverse sm:flex-row gap-4 mt-6 pt-6 border-t border-[#e02585]/30">
        <Button onClick={onClose} variant="secondary" disabled={isLoading}>
          Quay lại Sửa
        </Button>
        <Button onClick={() => onConfirm(content || '')} variant="primary" disabled={isLoading || !content || !content.trim()}>
          Chấp nhận & Sử dụng
        </Button>
      </div>
       <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #633aab;
          border-radius: 10px;
        }
      `}</style>
    </Modal>
  );
};

export default GeneratedContentModal;