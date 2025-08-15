'use client'

import { useState, type FormEvent, ChangeEvent, useRef } from 'react'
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
import { useAuth } from '@/lib/auth'
import { addEpisode } from '@/lib/episodes'
import { useToast } from '@/hooks/use-toast'
import type { User } from 'firebase/auth'

export function UploadDialog() {
  const [user, setUser] = useState<User | null>(null);
  const [isUploading, setIsUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [fileName, setFileName] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  useState(() => {
    const unsubscribe = useAuth(setUser);
    return () => unsubscribe();
  });

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      await handleUpload(file);
    }
  }

  const handleUpload = async (file: File) => {
    if (!user) {
        toast({
            title: "Authentication Error",
            description: "You must be logged in to upload an episode.",
            variant: "destructive",
        });
        return;
    }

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

    try {
        await addEpisode(user, file.name);
        toast({
            title: "Upload Successful",
            description: `${file.name} is now processing.`,
        });
    } catch (error) {
        toast({
            title: "Upload Failed",
            description: error.message,
            variant: "destructive",
        });
        clearInterval(interval);
        setProgress(0);
        setIsUploading(false);
    }
  }

  const resetState = () => {
    setIsUploading(false)
    setProgress(0)
    setFileName(null);
    if (fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => {
        setIsOpen(open);
        if (!open) resetState();
    }}>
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
                <input ref={fileInputRef} id="dropzone-file" type="file" className="hidden" onChange={handleFileChange} />
              </label>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center w-full h-64">
              <p className="mb-2 text-sm text-muted-foreground">
                {progress < 100 ? 'Uploading and processing...' : 'Processing complete!'}
              </p>
               {fileName && <p className="text-sm font-medium mb-4">{fileName}</p>}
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
             <DialogClose asChild>
                <Button type="button" variant="ghost">Cancel</Button>
             </DialogClose>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
