'use client';

import { useState } from 'react';
import { MessageCircle, Camera, Share2, Check } from 'lucide-react';

interface BlogShareButtonsProps {
  title: string;
  canonicalUrl: string;
}

export default function BlogShareButtons({
  title,
  canonicalUrl,
}: BlogShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(canonicalUrl);
  const encodedText = encodeURIComponent(`${title} — Tesla India Catalogue`);

  const handleCopy = async () => {
    const shareUrl =
      typeof window !== 'undefined' ? window.location.href : canonicalUrl;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <span className="text-xs font-medium tracking-[0.08em] uppercase text-[#A9ABB1]">
        Share Article
      </span>
      <div className="flex flex-wrap items-center gap-2.5">
        <a
          href={`https://wa.me/?text=${encodedText}%20${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-shine inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1D2024] border border-[#2E3135] hover:border-[#4ADE80] text-sm font-medium text-white"
        >
          <MessageCircle className="w-4 h-4 text-[#4ADE80]" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={handleCopy}
          className="btn-shine inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1D2024] border border-[#2E3135] hover:border-[#E82127] text-sm font-medium text-white cursor-pointer"
        >
          <Camera className="w-4 h-4 text-[#E82127]" />
          <span>Instagram</span>
        </button>

        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-shine inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1D2024] border border-[#2E3135] hover:border-[#8ACEFF] text-sm font-medium text-white"
        >
          <Share2 className="w-4 h-4 text-[#8ACEFF]" />
          <span>Facebook</span>
        </a>

        <a
          href={`https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-shine inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1D2024] border border-[#2E3135] hover:border-white text-sm font-medium text-white"
        >
          <Share2 className="w-4 h-4 text-white" />
          <span>X (Twitter)</span>
        </a>
      </div>

      {copied && (
        <p className="text-xs text-[#8ACEFF] inline-flex items-center gap-1.5" aria-live="polite">
          <Check className="w-3.5 h-3.5" />
          <span>Article link copied — ready to paste in your Instagram story or bio.</span>
        </p>
      )}
    </div>
  );
}
