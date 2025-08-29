import React from 'react'
import Container from '../Container'
import { PostForm } from '../index'
import { PenTool } from 'lucide-react'

function Addpost() {
  return (
    <div className='min-h-screen py-12'>
      <Container>
        {/* Header */}
        <div className="text-center mb-12 animate-fadeIn">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-modern rounded-2xl shadow-lg mb-6">
            <PenTool className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Create New Post</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Share your thoughts, ideas, and stories with the world
          </p>
        </div>

        {/* Form Container */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-modern-lg border border-gray-100 overflow-hidden animate-slideInUp">
            <div className="p-8 lg:p-12">
              <PostForm />
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default Addpost