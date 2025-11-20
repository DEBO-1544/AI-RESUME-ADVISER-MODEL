import React, { use, useCallback, useEffect } from 'react'
import { useDropzone } from 'react-dropzone'
import formatSize from '~/puter/lib'

interface FileProps {
  fileselect?: (file: File | null) => void
}

const FileUploader = ({ fileselect }: FileProps) => {
  const [file, setFile] = React.useState<File | null>(null)
  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0] || null
    fileselect?.(file)
  }, [fileselect])

  const { getRootProps, getInputProps, acceptedFiles } = useDropzone({
    onDrop,
    multiple: false,
    accept: { 'application/pdf': ['.pdf'] },
    maxSize: 5 * 1024 * 1024
  })

  useEffect(() => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0])
    }   }, [acceptedFiles])

  return (
    <div className="w-full gradient-border">
      <div {...getRootProps()} className="cursor-pointer p-4">
        <input {...getInputProps()} />

        {
          file ? (
            <div className="uploader-selected-file flex items-center space-x-3" onClick={(e) => e.stopPropagation()}>
              <img src="public/images/pdf.png" alt="pdf" className="size-10" />
              <div>
                <p className="text-sm font-medium text-gray-700 truncate max-w-xs">{file.name}</p>
                <p className="text-sm text-gray-500">{formatSize(file.size)}</p>
              </div>
              <button className="p-2 cursor-pointer" onClick={(e) =>{ e.stopPropagation(); setFile(null); fileselect?.(null) }}>
                <img src="public/icons/cross.svg" alt="remove" className="size-4" />
              </button>
            </div>
            
          ) : (
            <div className="flex flex-col items-center justify-center">
              <img src="public/icons/info.svg" alt="upload" className="size-20" />
              <p className="text-lg text-gray-500">
                <span className="font-semibold">Click to upload</span> or drag and drop
              </p>
              <p className="text-lg text-gray-500">PDF files only</p>
            </div>
          )
        }

      </div>
    </div>
  )
}

export default FileUploader
