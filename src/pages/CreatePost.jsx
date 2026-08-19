import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

function CreatePost() {
  const [preview, setPreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const navigate = useNavigate()

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setPreview(URL.createObjectURL(file))
      setErrorMsg('')
    }
  }

  const handleRemoveImage = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setPreview(null)
    const fileInput = document.getElementById('image')
    if (fileInput) fileInput.value = ''
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setErrorMsg('')
    const formData = new FormData(e.target)

    try {
      const res = await fetch('http://localhost:3000/create-post', {
        method: 'POST',
        body: formData,
      })
      const data = await res.json()

      if (res.ok) {
        navigate('/')
      } else {
        setErrorMsg(data.message || 'Failed to create post')
      }
    } catch (error) {
      console.error('Error uploading post:', error)
      setErrorMsg('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex items-center justify-center p-4 sm:p-6 relative">
      
      <div className="w-full max-w-lg bg-slate-800/80 backdrop-blur-xl rounded-3xl border border-slate-700/60 shadow-2xl p-6 sm:p-8 space-y-6">
        
        {/* Top Header with Embedded Back Navigation */}
        <div className="flex items-center gap-4 border-b border-slate-700/60 pb-5">
          <NavLink
            to="/"
            className="p-2.5 rounded-xl bg-slate-900/60 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/60 transition-all active:scale-95"
            title="Go back"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
          </NavLink>
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">Create New Post</h2>
            <p className="text-xs text-slate-400 mt-0.5">Share media and thoughts with your feed</p>
          </div>
        </div>

        {/* Error Alert */}
        {errorMsg && (
          <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 px-4 py-3 rounded-xl text-xs flex items-center gap-2">
            <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} encType="multipart/form-data" className="space-y-5">
          
          {/* Caption Input */}
          <div className="space-y-1.5">
            <label htmlFor="caption" className="block text-xs font-semibold text-slate-300 tracking-wide uppercase">
              Caption
            </label>
            <textarea
              id="caption"
              name="caption"
              rows="3"
              placeholder="Write something engaging..."
              className="w-full bg-slate-900/90 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/80 focus:border-transparent transition-all resize-none"
            />
          </div>

          {/* Media Dropzone */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-300 tracking-wide uppercase">
              Media Attachment
            </label>
            
            <div className="relative">
              <input
                type="file"
                id="image"
                name="image"
                accept="image/*"
                required
                onChange={handleImageChange}
                className="hidden"
              />
              
              <label
                htmlFor="image"
                className="flex flex-col items-center justify-center w-full min-h-[180px] border-2 border-dashed border-slate-700 hover:border-indigo-500/80 rounded-2xl cursor-pointer bg-slate-900/40 hover:bg-slate-900/70 transition-all duration-200 overflow-hidden relative group"
              >
                {preview ? (
                  <div className="relative w-full h-56">
                    <img
                      src={preview}
                      alt="Selected upload preview"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-xs font-medium text-white">
                      Click to swap image
                    </div>
                    {/* Clear Button */}
                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      className="absolute top-3 right-3 bg-slate-900/80 hover:bg-rose-600 text-slate-300 hover:text-white p-1.5 rounded-full backdrop-blur-md transition-all shadow-md z-10"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-8 text-center px-4 space-y-2">
                    <div className="p-3 bg-slate-800/80 rounded-2xl border border-slate-700/60 text-slate-400 group-hover:text-indigo-400 group-hover:border-indigo-500/40 transition-all">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-200">
                        Click to upload an image
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Supports PNG, JPG, or WEBP up to 10MB
                      </p>
                    </div>
                  </div>
                )}
              </label>
            </div>
          </div>

          {/* Submit CTA */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold text-sm py-3 px-4 rounded-xl shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                <span>Publishing Post...</span>
              </>
            ) : (
              <span>Publish Post</span>
            )}
          </button>
        </form>
      </div>
    </div>
  )
}

export default CreatePost