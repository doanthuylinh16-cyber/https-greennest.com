import React, { useState } from 'react';
import { Heart, X } from 'lucide-react';
import { BlogPost, Language } from '../data/greennestData';

interface JournalPageProps {
  lang: Language;
  posts: BlogPost[];
  onToggleLike: (postId: string) => void;
}

export const JournalPage: React.FC<JournalPageProps> = ({
  lang,
  posts,
  onToggleLike,
}) => {
  const [activePostId, setActivePostId] = useState<string | null>(null);
  const activePost = posts.find((p) => p.id === activePostId) ?? null;

  return (
    <div className="py-14 lg:py-20">
      <div className="max-w-[1180px] mx-auto px-6 space-y-12">
        <div className="max-w-2xl pb-8 border-b border-[#2D4739]/14">
          <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#4A6B3E]">
            {lang === 'en' ? 'GreenNest Journal · 5 Guides' : 'GreenNest Journal · 5 Bài viết'}
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#2D4739] mt-2">
            {lang === 'en'
              ? 'Practical Guides for Plastic-Reducing Living'
              : 'Cẩm Nang Sống Xanh Thực Tế'}
          </h1>
          <p className="text-sm sm:text-base text-[#58635D] mt-3">
            {lang === 'en'
              ? 'Honest breakdowns on bamboo vs plastic toothbrushes, proper bristle disposal, subscriptions, and green corporate gifting.'
              : 'Chia sẻ trung thực về bàn chải tre, cách xử lý lông nylon khi ủ phân, gói định kỳ và quà tặng doanh nghiệp xanh.'}
          </p>
        </div>

        {/* 5 Blog Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {posts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-[20px] p-6 border border-[#2D4739]/14 flex flex-col justify-between hover:-translate-y-0.5 transition-transform"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-[#58635D]">
                  <span className="font-bold text-[#4A6B3E]">
                    {lang === 'en' ? post.categoryEn : post.categoryVi}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{lang === 'en' ? post.readTimeEn : post.readTimeVi}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{post.date}</span>
                </div>

                <h2 className="font-display text-xl font-bold text-[#2D4739] leading-snug">
                  {lang === 'en' ? post.titleEn : post.titleVi}
                </h2>
                <p className="text-sm text-[#58635D] leading-relaxed">
                  {lang === 'en' ? post.excerptEn : post.excerptVi}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#2D4739]/12 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActivePostId(post.id)}
                  className="text-xs font-bold text-[#2D4739] hover:underline underline-offset-4 cursor-pointer"
                >
                  {lang === 'en' ? 'Read article →' : 'Đọc bài viết →'}
                </button>

                <button
                  type="button"
                  onClick={() => onToggleLike(post.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer tabular-nums ${
                    post.likedByMe
                      ? 'bg-[#2D4739] text-white border-[#2D4739]'
                      : 'bg-[#F5F2EB] text-[#2D4739] border-[#2D4739]/18 hover:bg-[#EAE4D7]'
                  }`}
                  aria-label="Like article"
                >
                  <Heart
                    className={`w-3.5 h-3.5 ${post.likedByMe ? 'fill-current' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{post.likes}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1F2622]/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-7 sm:p-10 border border-[#2D4739]/14 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div className="text-xs text-[#58635D] flex items-center gap-2">
                <span className="font-bold text-[#4A6B3E]">
                  {lang === 'en' ? activePost.categoryEn : activePost.categoryVi}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activePost.author}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{activePost.date}</span>
              </div>
              <button
                type="button"
                onClick={() => setActivePostId(null)}
                className="p-1.5 rounded-full hover:bg-[#F5F2EB] cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h2 className="font-display text-3xl font-bold text-[#2D4739] leading-tight">
              {lang === 'en' ? activePost.titleEn : activePost.titleVi}
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#1F2622] leading-relaxed">
              {(lang === 'en' ? activePost.contentEn : activePost.contentVi).map(
                (para, idx) => (
                  <p key={idx}>{para}</p>
                ),
              )}
            </div>

            <div className="pt-4 border-t border-[#2D4739]/14 flex items-center justify-between">
              <button
                type="button"
                onClick={() => onToggleLike(activePost.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer tabular-nums ${
                  activePost.likedByMe
                    ? 'bg-[#2D4739] text-white border-[#2D4739]'
                    : 'bg-[#F5F2EB] text-[#2D4739] border-[#2D4739]/18'
                }`}
              >
                <Heart
                  className={`w-4 h-4 ${activePost.likedByMe ? 'fill-current' : ''}`}
                />
                <span>
                  {lang === 'en' ? 'Helpful' : 'Thích bài viết'} ({activePost.likes})
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActivePostId(null)}
                className="px-5 py-2 rounded-full bg-[#2D4739] text-white text-xs font-semibold cursor-pointer"
              >
                {lang === 'en' ? 'Close' : 'Đóng'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
