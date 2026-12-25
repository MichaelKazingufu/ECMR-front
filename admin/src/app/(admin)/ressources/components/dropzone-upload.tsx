"use client";
import {
  Dropzone,
  DropZoneArea,
  DropzoneDescription,
  DropzoneFileList,
  DropzoneFileListItem,
  DropzoneMessage,
  DropzoneRemoveFile,
  DropzoneTrigger,
  useDropzone,
} from "@/components/ui/dropzone";
import { CloudUploadIcon, FileTextIcon, Trash2Icon } from "lucide-react";
 
export function DropzoneUpload({setFile, fileSrc}:{setFile: (file: File)=> void, fileSrc?: string}) {
  const dropzone = useDropzone({
    onDropFile: async (file: File) => {
      setFile(file)
      return {
        status: "success",
        result: URL.createObjectURL(file),
      };
    },
    validation: {
      accept: {
        "application/pdf": [".pdf"],
      },
      maxSize: 10 * 1024 * 1024,
      maxFiles: 1,
    },
  });
 
  return (
    <div className="not-prose flex flex-col gap-4">
      <Dropzone {...dropzone}>
        <div>
          <div className="flex justify-between">
            <DropzoneDescription>
              Please select 1 PDF file
            </DropzoneDescription>
            <DropzoneMessage />
          </div>
          <DropZoneArea>
            <DropzoneTrigger className="flex flex-col items-center gap-4 bg-transparent p-4 text-center text-sm">
              <CloudUploadIcon className="size-8" />
              <div>
                <p className="font-semibold text-xs">Upload PDF file</p>
                <p className="text-xs text-muted-foreground">
                  Click here or drag and drop to upload
                </p>
              </div>
            </DropzoneTrigger>
          </DropZoneArea>
        </div>
 
        <DropzoneFileList className="grid grid-cols-3 gap-3 p-0">
          {dropzone.fileStatuses.map((file) => (
            <DropzoneFileListItem
              className="overflow-hidden rounded-md bg-secondary p-0 shadow-sm"
              key={file.id}
              file={file}
            >
              {file.status === "pending" && (
                <div className="aspect-video animate-pulse bg-muted" />
              )}
              {file.status === "success" && (
                <div className="flex aspect-video items-center justify-center bg-primary/10 text-primary">
                  <div className="flex flex-col items-center gap-2">
                    <FileTextIcon className="size-8" />
                    <span className="text-xs font-medium uppercase tracking-wide">PDF</span>
                  </div>
                </div>
              )}
              <div className="flex items-center justify-between p-2 pl-4">
                <div className="min-w-0">
                  <p className="truncate text-sm">{file.fileName}</p>
                  <p className="text-xs text-muted-foreground">
                    {(file.file.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                </div>
                {/* <DropzoneRemoveFile
                  variant="ghost"
                  className="shrink-0 hover:outline"
                >
                  <Trash2Icon className="size-4" />
                </DropzoneRemoveFile> */}
              </div>
            </DropzoneFileListItem>
          ))}
          {dropzone.fileStatuses.length === 0 && fileSrc && (
            <div className="flex aspect-video items-center justify-center rounded-md bg-primary/10 text-primary">
              <div className="flex flex-col items-center gap-2">
                <FileTextIcon className="size-8" />
                <span className="text-xs font-medium uppercase tracking-wide">PDF</span>
              </div>
            </div>
          )}
        </DropzoneFileList>
      </Dropzone>
    </div>
  );
}