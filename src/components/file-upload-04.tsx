"use client";

import { File, X } from "lucide-react";
import { FaFilePdf } from "react-icons/fa6";
import { type ChangeEvent, type DragEvent, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import { Upload } from "lucide-react";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

import { uploadFiles as uploadPdfFiles } from "@/features/main/pages/dashboard/api/upload.api";
import { Spinner } from "./ui/spinner";

export default function FileUpload04() {
    const [fileDetails, setFileDetails] = useState<
        Array<{
            file: File | null;
            progress: number;
            uploading: boolean;
        }>
    >([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const validFileTypes = ["application/pdf"];

    const uploadFiles = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (fileDetails.length === 0) {
            toast.error("Please select at least one file to upload.", {
                position: "bottom-right",
                duration: 3000,
            });
            return;
        }
        setIsLoading(true);

        const formData = new FormData();
        fileDetails.forEach(({ file }) => {
            if (file) formData.append("files", file);
        });

        try {
            const response = await uploadPdfFiles(formData);
            if (response.failedFiles) {
                const failedFiles = response.failedFiles as Array<{
                    filename: string;
                    reason: string;
                }>;
                for (const file of failedFiles) {
                    toast.error(
                        `Upload failed for file ${file.filename} due to '${file.reason}'`,
                    );
                }
            }
            if (response.excessFiles) {
                toast.error(response.excessFiles);
            }
            toast.success(response.message);
        } catch (error) {
            console.error("Upload error:", error);
            if (
                typeof error === "object" &&
                error !== null &&
                "error" in error &&
                "reason" in error
            ) {
                toast.error((error as { error: string }).error);
                const errorReason = (
                    error as {
                        reason: {
                            failedFiles: Array<{
                                filename: string;
                                reason: string;
                            }>;
                            excessFiles: string;
                        };
                    }
                ).reason;
                if (errorReason?.failedFiles) {
                    const failedFiles = errorReason.failedFiles;
                    for (const file of failedFiles) {
                        toast.error(
                            `Upload failed for file ${file.filename} due to '${file.reason}'`,
                        );
                    }
                }
                if (errorReason?.excessFiles) {
                    toast.error(errorReason.excessFiles);
                }
            } else {
                toast.error("Something went wrong while uploading files");
            }
        } finally {
            setIsLoading(false);
            setIsOpen(false);
            setFileDetails([]);
        }
    };

    const handleFile = (file: Array<File>) => {
        if (!file || file?.length === 0) return;

        let validFiles = file.filter((f) => validFileTypes.includes(f.type));
        validFiles = validFiles.filter((f) => f.size <= 10 * 1024 * 1024); // Filter files larger than 10MB
        validFiles = validFiles.filter(
            (f) => !fileDetails.some((fd) => fd.file?.name === f.name),
        ); // Filter out already added files

        if (validFiles.length === 0) {
            toast.error("Please upload PDF files.", {
                position: "bottom-right",
                duration: 3000,
            });
            return;
        }

        setFileDetails((prev) => [
            ...prev,
            ...validFiles.map((f) => ({
                file: f,
                progress: 0,
                uploading: true,
            })),
        ]);
    };

    const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
        handleFile(event.target.files ? Array.from(event.target.files) : []);
    };

    const handleDrop = (event: DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        handleFile(
            event.dataTransfer.files
                ? Array.from(event.dataTransfer.files)
                : [],
        );
    };

    const resetFile = (fileIndex: number) => {
        setFileDetails((prev) => prev.filter((_, i) => i !== fileIndex));
    };

    const getFileIcon = (fileName: string | undefined) => {
        if (!fileName) return <File />;

        const fileExt = fileName.split(".").pop()?.toLowerCase() || "";
        return ["pdf"].includes(fileExt) ? (
            <FaFilePdf className="h-5 w-5 text-foreground" />
        ) : (
            <File className="h-5 w-5 text-foreground" />
        );
    };

    const formatFileSize = (bytes: number) => {
        if (bytes === 0) return "0 Bytes";
        const k = 1024;
        const sizes = ["Bytes", "KB", "MB", "GB"];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 md:mr-2" />
                    <span className="hidden md:inline">Upload File</span>
                </Button>
            </DialogTrigger>
            <div className="flex items-center justify-center p-10 w-full max-w-lg">
                {/* <Dialog> */}
                <form
                    id="upload-file"
                    className="w-full"
                    onSubmit={uploadFiles}
                >
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>File Upload</DialogTitle>
                            <DialogDescription>
                                Upload your PDF files here. Each file should be
                                less than 10MB and you can upload up to 10 files
                                at a time.
                            </DialogDescription>
                        </DialogHeader>

                        <div className="no-scrollbar -mx-4 max-h-[50vh] overflow-y-auto px-4">
                            <div
                                className="flex justify-center rounded-md border mt-2 border-dashed border-input px-6 py-12"
                                onDragOver={(e) => e.preventDefault()}
                                onDrop={handleDrop}
                            >
                                <div>
                                    <File
                                        className="mx-auto h-12 w-12 text-muted-foreground"
                                        aria-hidden={true}
                                    />
                                    <div className="flex text-sm leading-6 text-muted-foreground">
                                        <p>Drag and drop or</p>
                                        <label
                                            htmlFor="file-upload-03"
                                            className="relative cursor-pointer rounded-sm pl-1 font-medium text-primary hover:underline hover:underline-offset-4"
                                        >
                                            <span>choose file</span>
                                            <input
                                                id="file-upload-03"
                                                name="file-upload-03"
                                                type="file"
                                                className="sr-only"
                                                accept=".pdf"
                                                onChange={handleFileChange}
                                                // ref={fileInputRef}
                                                multiple
                                            />
                                        </label>
                                        <p className="text-pretty pl-1">
                                            to upload
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <p className="text-pretty mt-2 text-xs leading-5 text-muted-foreground sm:flex sm:items-center sm:justify-between">
                                <span>Accepted file types: PDf files.</span>
                                <span className="pl-1 sm:pl-0">
                                    Max. size: 10MB
                                </span>
                            </p>

                            {fileDetails.length > 0 &&
                                fileDetails.map(({ file }, index) => {
                                    return (
                                        <Card
                                            className="relative mt-8 bg-muted p-4 gap-4"
                                            key={index}
                                        >
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon-sm"
                                                className="absolute right-1 top-1 text-muted-foreground hover:text-foreground"
                                                aria-label="Remove"
                                                onClick={() => resetFile(index)}
                                            >
                                                <X
                                                    className="h-5 w-5 shrink-0"
                                                    aria-hidden={true}
                                                />
                                            </Button>

                                            <div className="flex items-center space-x-2.5">
                                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-background shadow-sm ring-1 ring-inset ring-border">
                                                    {getFileIcon(file?.name)}
                                                </span>
                                                <div>
                                                    <p className="text-pretty text-xs font-medium text-foreground">
                                                        {file?.name}
                                                    </p>
                                                    <p className="text-pretty mt-0.5 text-xs text-muted-foreground">
                                                        {file &&
                                                            formatFileSize(
                                                                file.size,
                                                            )}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* <div className="flex items-center space-x-3">
                                            <Progress
                                                value={progress}
                                                className="h-1.5"
                                            />
                                            <span className="text-xs text-muted-foreground">
                                                {progress}%
                                            </span>
                                        </div> */}
                                        </Card>
                                    );
                                })}
                        </div>
                        <DialogFooter>
                            <div className="mt-8 flex items-center justify-end space-x-3">
                                <DialogClose asChild>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        className="whitespace-nowrap"
                                    >
                                        Cancel
                                    </Button>
                                </DialogClose>
                                <Button
                                    type="submit"
                                    className="whitespace-nowrap"
                                    form="upload-file"
                                    disabled={isLoading}
                                >
                                    {isLoading ? (
                                        <>
                                            <Spinner data-icon="inline-start" />{" "}
                                            Uploading
                                        </>
                                    ) : (
                                        "Upload"
                                    )}
                                </Button>
                            </div>
                        </DialogFooter>
                    </DialogContent>
                </form>
                {/* </Dialog> */}
            </div>
        </Dialog>
    );
}
