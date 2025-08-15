'use client'

import { useState, type FormEvent } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { UploadCloud, PlusCircle } from 'lucide-react'

export function UploadDialog() {
  const [isUploading, setIsUploading] = useState(false)
  const [progress, setProgress] = useState(0)

  const handleUpload = (e: FormEvent) => {
    e.preventDefault()
    setIsUploading(true)
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95) {
          clearInterval(interval)
          return 100
        }
        return prev + 5
      })
    }, 200)
  }

  const resetState = () => {
    setIsUploading(false)
    setProgress(0)
  }

  return (
    <Dialog onOpenChange={(open) => !open && resetState()}>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2" />
          Upload Episode
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">Upload New Episode</DialogTitle>
          <DialogDescription>
            Drag and drop your audio file here or click to browse.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          {!isUploading ? (
            <div className="flex items-center justify-center w-full">
              <label
                htmlFor="dropzone-file"
                className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-muted hover:bg-muted/80"
              >
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <UploadCloud className="w-10 h-10 mb-3 text-muted-foreground" />
                  <p className="mb-2 text-sm text-muted-foreground">
                    <span className="font-semibold">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-xs text-muted-foreground">MP3, WAV, or M4A (MAX. 500MB)</p>
                </div>
                <input id="dropzone-file" type="file" className="hidden" onChange={handleUpload} />
              </label>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center w-full h-64">
              <p className="mb-2 text-sm text-muted-foreground">Uploading your episode...</p>
              <Progress value={progress} className="w-[60%]" />
              <p className="mt-2 text-sm font-bold">{progress}%</p>
            </div>
          )}
        </div>
        <DialogFooter>
          {progress === 100 ? (
            <DialogClose asChild>
              <Button type="button">Done</Button>
            </DialogClose>
          ) : (
            <Button type="button" disabled={isUploading} onClick={handleUpload}>
              Upload
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
