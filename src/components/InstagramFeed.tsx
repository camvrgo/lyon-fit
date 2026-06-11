/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { instagramPosts } from "../data";
import { 
  Heart, 
  MessageCircle, 
  Instagram, 
  Send, 
  X, 
  Check, 
  Instagram as InstagramIcon, 
  Users 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { InstagramPost } from "../types";

export default function InstagramFeed() {
  const [selectedPost, setSelectedPost] = useState<InstagramPost | null>(null);
  const [newComment, setNewComment] = useState("");
  const [localPosts, setLocalPosts] = useState<InstagramPost[]>(instagramPosts);
  const [likedPosts, setLikedPosts] = useState<{ [key: string]: boolean }>({});

  const openPostModal = (post: InstagramPost) => {
    setSelectedPost(post);
    setNewComment("");
  };

  const closePostModal = () => {
    setSelectedPost(null);
  };

  const handleLikeToggle = (postId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const isCurrentlyLiked = likedPosts[postId];
    setLikedPosts({
      ...likedPosts,
      [postId]: !isCurrentlyLiked,
    });

    setLocalPosts(
      localPosts.map((post) => {
        if (post.id === postId) {
          return {
            ...post,
            likes: isCurrentlyLiked ? post.likes - 1 : post.likes + 1,
          };
        }
        return post;
      })
    );

    // Update selected post if open
    if (selectedPost && selectedPost.id === postId) {
      setSelectedPost({
        ...selectedPost,
        likes: isCurrentlyLiked ? selectedPost.likes - 1 : selectedPost.likes + 1,
      });
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !selectedPost) return;

    const updatedPosts = localPosts.map((p) => {
      if (p.id === selectedPost.id) {
        const updatedComments = [
          ...p.comments,
          { user: "atleta_lyon", text: newComment.trim() },
        ];
        return {
          ...p,
          comments: updatedComments,
          commentsCount: updatedComments.length,
        };
      }
      return p;
    });

    setLocalPosts(updatedPosts);
    // Sync with currently open modal state
    const currentPost = updatedPosts.find((p) => p.id === selectedPost.id);
    if (currentPost) {
      setSelectedPost(currentPost);
    }
    setNewComment("");
  };

  return (
    <section id="instagram" className="py-24 sm:py-32 bg-black border-t border-white/5 relative">
      {/* Decorative ambient radial backlights */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[450px] h-[450px] bg-yellow-400/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-[350px] h-[350px] bg-yellow-400/3 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16 sm:mb-20">
          <div className="flex items-center justify-center gap-2 text-yellow-400">
            <InstagramIcon className="h-5 w-5 stroke-[2.5]" />
            <span className="font-sans text-xs font-black tracking-widest uppercase">
              ✦ COMUNIDADE ATIVA
            </span>
          </div>
          <h2 className="font-sans font-black text-3xl sm:text-5xl text-white uppercase italic tracking-tighter">
            SINTA A ENERGIA <span className="text-yellow-400">LYON</span>
          </h2>
          <p className="font-sans text-stone-400 text-sm sm:text-base max-w-2xl mx-auto">
            Siga-nos em <span className="text-white font-bold">@lyonfitness</span> e receba diariamente treinos, vídeos motivacionais e dicas de regeneração de alto nível.
          </p>
          <div className="h-1.5 w-24 bg-yellow-400 rounded-none mx-auto mt-2" />
        </div>

        {/* Instagram Posts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16" id="insta-posts-grid">
          {localPosts.map((post) => {
            const isLiked = likedPosts[post.id];
            return (
              <motion.div
                key={post.id}
                whileHover={{ y: -6 }}
                onClick={() => openPostModal(post)}
                className="bg-[#050505] border border-white/5 rounded-none overflow-hidden cursor-pointer shadow-xl relative group"
              >
                {/* Photo Frame */}
                <div className="relative aspect-square w-full overflow-hidden">
                  <img
                    src={post.image}
                    alt="Instagram Post"
                    className="w-full h-full object-cover filter grayscale opacity-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Glass Hover Overlay showing Likes & Comments */}
                  <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-8 text-white z-10">
                    <button
                      onClick={(e) => handleLikeToggle(post.id, e)}
                      className="flex items-center gap-2 group/btn cursor-pointer"
                    >
                      <Heart
                        className={`h-6 w-6 transition-transform group-hover/btn:scale-110 ${
                          isLiked ? "fill-red-500 text-red-500" : "text-white"
                        }`}
                      />
                      <span className="font-sans font-bold text-lg">{post.likes}</span>
                    </button>
                    <div className="flex items-center gap-2">
                      <MessageCircle className="h-6 w-6" />
                      <span className="font-sans font-bold text-lg">{post.commentsCount}</span>
                    </div>
                  </div>
                </div>

                {/* Micro Footer on Card */}
                <div className="p-4 flex items-center justify-between border-t border-white/5 text-stone-400 bg-[#070707]">
                  <div className="flex items-center gap-2 text-xs font-semibold">
                    <Heart
                      onClick={(e) => handleLikeToggle(post.id, e)}
                      className={`h-4 w-4 cursor-pointer hover:scale-110 active:scale-95 transition-all ${
                        isLiked ? "fill-red-500 text-red-500" : "text-stone-400"
                      }`}
                    />
                    <span>{post.likes}</span>
                  </div>
                  <span className="font-mono text-[10px] font-bold tracking-widest uppercase text-stone-400 bg-black px-2 py-1 rounded-none border border-white/5">
                    Clique para interagir
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Call to follow on actual server */}
        <div className="flex justify-center">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3.5 border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black font-sans font-black text-xs tracking-widest uppercase rounded-none transition-colors cursor-pointer"
          >
            <Instagram className="h-4 w-4" />
            Visitar Comunidade no Instagram
          </a>
        </div>
      </div>

      {/* Instagram Post Detail Modal */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4" id="instagram-modal">
            {/* Modal Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closePostModal}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm shadow-2xl"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.3 }}
              className="relative bg-black border border-white/10 w-full max-w-4xl rounded-none overflow-hidden shadow-2xl flex flex-col md:flex-row z-10 max-h-[85vh]"
            >
              <button
                onClick={closePostModal}
                className="absolute top-4 right-4 z-20 p-1.5 bg-black border border-white/10 text-stone-400 hover:text-white rounded-none hover:bg-zinc-900"
                aria-label="Fechar"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Left Column: Image */}
              <div className="md:w-1/2 aspect-square md:aspect-auto md:h-full bg-black flex items-center">
                <img
                  src={selectedPost.image}
                  alt={selectedPost.caption}
                  className="w-full h-full object-cover max-h-[40vh] md:max-h-full"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Right Column: Interaction details */}
              <div className="md:w-1/2 p-6 flex flex-col justify-between max-h-[45vh] md:max-h-full overflow-y-auto">
                <div>
                  {/* Admin Header */}
                  <div className="flex items-center gap-3 pb-4 border-b border-white/10">
                    <div className="bg-yellow-400 text-black p-2 rounded-none font-black text-sm">
                      LF
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-sans font-black text-white text-sm uppercase tracking-wide">
                          lyonfitness
                        </span>
                        <div className="bg-yellow-400 text-black p-0.5 rounded-none scale-75">
                          <Check className="h-3 w-3 stroke-[4]" />
                        </div>
                      </div>
                      <span className="font-mono text-stone-400 text-[10px] tracking-wider uppercase italic">
                        Academia Premium • Joinville
                      </span>
                    </div>
                  </div>

                  {/* Caption */}
                  <div className="py-4 border-b border-white/10 text-stone-300 text-sm leading-relaxed max-h-32 overflow-y-auto">
                    {selectedPost.caption}
                  </div>

                  {/* Comments list */}
                  <div className="py-4 space-y-3.5 max-h-[160px] overflow-y-auto">
                    <span className="font-mono text-[10px] text-yellow-400 uppercase tracking-widest block italic">
                      Comentários ({selectedPost.comments.length})
                    </span>
                    <div className="space-y-3">
                      {selectedPost.comments.map((comm, idx) => (
                        <div key={idx} className="text-sm font-sans flex items-start gap-2.5">
                          <span className="font-bold text-yellow-400 tracking-wide shrink-0 font-mono text-[13px] lowercase">
                            @{comm.user}:
                          </span>
                          <span className="text-stone-300 font-medium leading-tight">
                            {comm.text}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Section: Likes, date and new comment input */}
                <div className="pt-4 border-t border-white/10 space-y-4">
                  {/* Action row */}
                  <div className="flex items-center justify-between text-xs font-bold text-stone-400">
                    <button
                      onClick={() => handleLikeToggle(selectedPost.id)}
                      className="flex items-center gap-1.5 cursor-pointer hover:text-white"
                    >
                      <Heart
                        className={`h-5 w-5 ${
                          likedPosts[selectedPost.id] ? "fill-red-500 text-red-500" : "text-stone-400"
                        }`}
                      />
                      <span>{selectedPost.likes} curtidas</span>
                    </button>
                    <span className="font-mono text-[10px] uppercase italic text-stone-500">{selectedPost.date}</span>
                  </div>

                  {/* Comment Input */}
                  <form onSubmit={handleAddComment} className="flex gap-2">
                    <input
                      type="text"
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Adicione um comentário..."
                      className="flex-1 px-3 py-2 bg-black hover:bg-white/5 border border-white/10 text-sm text-white rounded-none placeholder-stone-500 focus:outline-none focus:border-yellow-400 transition-colors"
                    />
                    <button
                      type="submit"
                      className="p-2.5 bg-yellow-400 text-black rounded-none font-black hover:bg-yellow-300 cursor-pointer flex items-center justify-center shrink-0 transition-colors"
                      aria-label="Postar"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </form>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
