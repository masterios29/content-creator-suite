'use client'

import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Scissors, FileText, Video, Sparkles } from 'lucide-react'
import VideoClipper from '@/components/video-clipper'
import TextToVideo from '@/components/text-to-video'

export default function Home() {
  const [activeTab, setActiveTab] = useState('clipper')

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/20 backdrop-blur-xl">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Video className="h-8 w-8 text-purple-400" />
                <Sparkles className="h-4 w-4 text-yellow-400 absolute -top-1 -right-1" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Content Creator Suite</h1>
                <p className="text-sm text-gray-400">Videos virales en segundos</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-sm font-medium">
                v1.0
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 bg-white/5 border border-white/10 mb-8">
            <TabsTrigger 
              value="clipper" 
              className="data-[state=active]:bg-purple-600 data-[state=active]:text-white text-gray-400 flex items-center gap-2"
            >
              <Scissors className="h-4 w-4" />
              Video Clipper
            </TabsTrigger>
            <TabsTrigger 
              value="text-to-video"
              className="data-[state=active]:bg-purple-600 data-[state=active]:text-white text-gray-400 flex items-center gap-2"
            >
              <FileText className="h-4 w-4" />
              Texto a Video
            </TabsTrigger>
          </TabsList>

          <TabsContent value="clipper" className="mt-0">
            <div className="max-w-5xl mx-auto">
              <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl text-white flex items-center justify-center gap-2">
                    <Scissors className="h-6 w-6 text-purple-400" />
                    Video Clipper
                  </CardTitle>
                  <CardDescription className="text-gray-400">
                    Divide videos largos en clips perfectos para TikTok, Reels y YouTube Shorts
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <VideoClipper />
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="text-to-video" className="mt-0">
            <div className="max-w-5xl mx-auto">
              <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl text-white flex items-center justify-center gap-2">
                    <FileText className="h-6 w-6 text-purple-400" />
                    Texto a Video
                  </CardTitle>
                  <CardDescription className="text-gray-400">
                    Convierte historias de Reddit, Wattpad o tus textos en videos con voz IA
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <TextToVideo />
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black/20 backdrop-blur-xl mt-auto">
        <div className="container mx-auto px-4 py-4">
          <p className="text-center text-sm text-gray-500">
            Content Creator Suite - Creado con IA para creadores de contenido
          </p>
        </div>
      </footer>
    </div>
  )
}
