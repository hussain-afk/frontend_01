import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { 
  RefreshCw, 
  Plus, 
  Trash2, 
  Edit3, 
  Check, 
  X, 
  Maximize2, 
  FileImage, 
  Radio 
} from 'lucide-react'

function AllPosts() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [selectedImage, setSelectedImage] = useState(null)
  const [editingPost, setEditingPost] = useState(null)
  const [editCaption, setEditCaption] = useState('')

  const fetchPosts = async () => {
    setRefreshing(true)
    try {
      const response = await fetch('https://yt-backend-sheyrians-coding-school.vercel.app/posts')
      const data = await response.json()
      setPosts(data)
    } catch (error) {
      console.error('Error fetching posts:', error)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this post?')) return
    try {
      const response = await fetch(`https://yt-backend-sheyrians-coding-school.vercel.app/delete-post/${id}`, {
        method: 'DELETE',
      })
      if (response.ok) {
        setPosts((prev) => prev.filter((post) => post._id !== id))
      }
    } catch (error) {
      console.error('Error deleting post:', error)
    }
  }

  const handleUpdate = async (id) => {
    try {
      const response = await fetch(`https://yt-backend-sheyrians-coding-school.vercel.app/update-post/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ caption: editCaption }),
      })
      if (response.ok) {
        setPosts((prev) =>
          prev.map((post) =>
            post._id === id ? { ...post, caption: editCaption } : post
          )
        )
        setEditingPost(null)
      }
    } catch (error) {
      console.error('Error updating post:', error)
    }
  }

  useEffect(() => {
    fetchPosts()
  }, [])

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-4 sm:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          {/* Left Section: Titles */}
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <h1 className="text-2xl font-bold text-white tracking-tight">Community Feed</h1>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <Radio className="w-3 h-3 animate-pulse" />
                Live
              </span>
            </div>
            <p className="text-sm text-slate-400">Explore all the latest updates and media</p>
          </div>

          {/* Right Section: Action Buttons */}
          <div className="flex items-center gap-3 self-start sm:self-auto">
            {/* Refresh Button */}
            <button
              onClick={fetchPosts}
              disabled={refreshing}
              className="inline-flex items-center gap-2 bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 hover:text-white text-xs font-medium px-4 py-2.5 rounded-xl border border-slate-700/60 shadow-sm backdrop-blur-sm transition-all duration-200 active:scale-95 disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-slate-400 ${refreshing ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>

            {/* Primary CTA: Create Post Button */}
            <NavLink
              to="/create-post"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 transition-all duration-200 active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>Create Post</span>
            </NavLink>
          </div>
        </div>

        {/* Loading State Skeletons */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700/40 space-y-4 animate-pulse">
                <div className="h-48 bg-slate-700/50 rounded-xl"></div>
                <div className="h-4 bg-slate-700/50 rounded w-3/4"></div>
                <div className="h-3 bg-slate-700/50 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        ) : posts.length === 0 ? (
          
          /* Empty State */
          <div className="text-center py-16 bg-slate-800/30 rounded-2xl border border-dashed border-slate-700/60 space-y-3">
            <FileImage className="w-12 h-12 text-slate-500 mx-auto stroke-1" />
            <p className="text-base font-medium text-slate-300">No posts found</p>
            <p className="text-xs text-slate-500">Be the first one to upload a post!</p>
          </div>
        ) : (

          /* Posts Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <div
                key={post._id}
                className="bg-slate-800/80 backdrop-blur-md rounded-2xl border border-slate-700/60 shadow-xl overflow-hidden hover:border-slate-600 transition-all group flex flex-col"
              >
                {/* Media Section */}
                {post.image && (
                  <div 
                    className="relative aspect-video bg-slate-900 overflow-hidden cursor-pointer" 
                    onClick={() => setSelectedImage(post.image)}
                  >
                    <img
                      src={post.image}
                      alt={post.caption || 'Post image'}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5 text-xs font-medium text-white">
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Click to expand</span>
                    </div>
                  </div>
                )}

                {/* Content Section */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                  {editingPost === post._id ? (
                    <div className="space-y-3">
                      <textarea
                        value={editCaption}
                        onChange={(e) => setEditCaption(e.target.value)}
                        className="w-full bg-slate-900 border border-indigo-500/80 rounded-xl p-2.5 text-xs text-slate-100 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                        rows="3"
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setEditingPost(null)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs text-slate-400 hover:text-white transition-colors"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>Cancel</span>
                        </button>
                        <button
                          onClick={() => handleUpdate(post._id)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-medium transition-colors"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Save</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-slate-200 line-clamp-3 leading-relaxed">
                      {post.caption || <span className="text-slate-500 italic">No caption provided</span>}
                    </p>
                  )}

                  {/* Actions Footer */}
                  <div className="pt-3 border-t border-slate-700/40 flex items-center justify-between text-xs text-slate-400">
                    <span>{new Date(post.createdAt || Date.now()).toLocaleDateString()}</span>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => {
                          setEditingPost(post._id)
                          setEditCaption(post.caption || '')
                        }}
                        className="inline-flex items-center gap-1 hover:text-indigo-400 transition-colors"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => handleDelete(post._id)}
                        className="inline-flex items-center gap-1 hover:text-rose-400 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Image Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl border border-slate-700">
            <button 
              onClick={() => setSelectedImage(null)} 
              className="absolute top-3 right-3 bg-slate-900/80 p-2 rounded-full text-slate-300 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <img src={selectedImage} alt="Expanded view" className="w-full h-full object-contain" />
          </div>
        </div>
      )}
    </div>
  )
}

export default AllPosts