import { useState } from "react";
import { Check, Upload as UploadIcon, FileText, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";

type Step = 1 | 2 | 3;
type ProcessingStatus = "idle" | "uploading" | "processing" | "complete" | "failed";

export default function SubmissionPage() {
    const [step, setStep] = useState<Step>(1);
    const [status, setStatus] = useState<ProcessingStatus>("idle");
    const navigate = useNavigate();

    // Form Data
    const [metadata, setMetadata] = useState({
        title: "",
        abstract: "",
        authors: "",
        category: "cs",
    });
    const [file, setFile] = useState<File | null>(null);

    const handleNext = () => setStep((s) => (s < 3 ? (s + 1 as Step) : s));
    const handleBack = () => setStep((s) => (s > 1 ? (s - 1 as Step) : s));

    const handleSubmit = async () => {
        setStatus("uploading");

        // Simulate Upload Delay (Flow 3: Upload)
        await new Promise(r => setTimeout(r, 1500));

        // Simulate AI Processing (Flow 3: AI Processing)
        setStatus("processing");
        await new Promise(r => setTimeout(r, 3000));

        // Success
        setStatus("complete");

        // Redirect after short delay
        setTimeout(() => {
            // In a real app we would navigate to the new paper ID
            navigate("/");
        }, 1500);
    };

    return (
        <div className="max-w-3xl mx-auto space-y-8">
            {/* Header */}
            <div className="space-y-2">
                <h1 className="text-3xl font-bold text-primary">Submit New Paper</h1>
                <p className="text-muted-foreground">Follow the steps to upload and index your research paper.</p>
            </div>

            {/* Stepper */}
            <div className="flex items-center justify-between relative">
                <div className="absolute left-0 top-1/2 w-full h-0.5 bg-border -z-10" />
                {[1, 2, 3].map((s) => (
                    <div
                        key={s}
                        className={cn(
                            "w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 bg-background transition-colors",
                            step >= s ? "border-primary text-primary" : "border-muted-foreground text-muted-foreground",
                            step > s && "bg-primary text-white border-primary"
                        )}
                    >
                        {step > s ? <Check className="w-5 h-5" /> : s}
                    </div>
                ))}
            </div>

            {/* Content */}
            <div className="bg-surface border rounded-lg p-8 shadow-sm min-h-[400px]">
                {status === "idle" ? (
                    <>
                        {step === 1 && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                                <h2 className="text-xl font-semibold">Paper Metadata</h2>
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Title *</label>
                                        <input
                                            type="text"
                                            value={metadata.title}
                                            onChange={(e) => setMetadata({ ...metadata, title: e.target.value })}
                                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                            placeholder="e.g. Attention Is All You Need"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Abstract *</label>
                                        <textarea
                                            value={metadata.abstract}
                                            onChange={(e) => setMetadata({ ...metadata, abstract: e.target.value })}
                                            className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary resize-none font-serif"
                                            placeholder="Paste abstract here..."
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Authors (comma separated)</label>
                                        <input
                                            type="text"
                                            value={metadata.authors}
                                            onChange={(e) => setMetadata({ ...metadata, authors: e.target.value })}
                                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                            placeholder="Ashish Vaswani, Noam Shazeer..."
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                                <h2 className="text-xl font-semibold">Upload PDF</h2>
                                <div
                                    className="border-2 border-dashed border-muted-foreground/25 rounded-lg h-64 flex flex-col items-center justify-center text-center p-6 hover:bg-accent/5 transition-colors cursor-pointer"
                                    onClick={() => document.getElementById('file-upload')?.click()}
                                >
                                    <input
                                        id="file-upload"
                                        type="file"
                                        className="hidden"
                                        accept=".pdf"
                                        onChange={(e) => setFile(e.target.files?.[0] || null)}
                                    />
                                    {file ? (
                                        <div className="space-y-4">
                                            <FileText className="w-16 h-16 text-primary mx-auto" />
                                            <div>
                                                <p className="font-medium text-lg">{file.name}</p>
                                                <p className="text-sm text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                            </div>
                                            <button onClick={(e) => { e.stopPropagation(); setFile(null); }} className="text-red-500 text-sm hover:underline">Remove</button>
                                        </div>
                                    ) : (
                                        <div className="space-y-2">
                                            <UploadIcon className="w-12 h-12 text-muted-foreground mx-auto" />
                                            <p className="font-medium">Click to upload or drag and drop</p>
                                            <p className="text-xs text-muted-foreground">PDF only (max 10MB)</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                                <h2 className="text-xl font-semibold">Review Submission</h2>
                                <div className="space-y-4 text-sm">
                                    <div className="bg-accent/10 p-4 rounded-md space-y-2">
                                        <p><span className="font-semibold">Title:</span> {metadata.title}</p>
                                        <p><span className="font-semibold">Authors:</span> {metadata.authors}</p>
                                        <p><span className="font-semibold">File:</span> {file?.name}</p>
                                    </div>
                                    <div>
                                        <span className="font-semibold block mb-1">Abstract:</span>
                                        <p className="text-muted-foreground font-serif leading-relaxed line-clamp-6">{metadata.abstract}</p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="flex flex-col items-center justify-center h-full space-y-6 py-12">
                        {status === "uploading" && (
                            <>
                                <Loader2 className="w-16 h-16 text-primary animate-spin" />
                                <h3 className="text-xl font-semibold">Uploading File...</h3>
                            </>
                        )}
                        {status === "processing" && (
                            <>
                                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center">
                                    <Loader2 className="w-8 h-8 text-accent animate-spin" />
                                </div>
                                <div className="text-center space-y-1">
                                    <h3 className="text-xl font-semibold">AI Processing</h3>
                                    <p className="text-muted-foreground">Extracting metadata and generating embeddings...</p>
                                </div>
                            </>
                        )}
                        {status === "complete" && (
                            <>
                                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                                    <Check className="w-8 h-8" />
                                </div>
                                <div className="text-center space-y-1">
                                    <h3 className="text-xl font-semibold">Submission Complete!</h3>
                                    <p className="text-muted-foreground">Your paper is now in the review queue.</p>
                                </div>
                            </>
                        )}
                    </div>
                )}
            </div>

            {/* Actions */}
            {status === "idle" && (
                <div className="flex justify-between">
                    <button
                        onClick={handleBack}
                        disabled={step === 1}
                        className="px-6 py-2 rounded-md border text-sm font-medium hover:bg-accent/5 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Back
                    </button>

                    {step < 3 ? (
                        <button
                            onClick={handleNext}
                            disabled={
                                (step === 1 && (!metadata.title || !metadata.abstract)) ||
                                (step === 2 && !file)
                            }
                            className="px-6 py-2 rounded-md bg-primary text-white text-sm font-medium hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Next Step
                        </button>
                    ) : (
                        <button
                            onClick={handleSubmit}
                            className="px-6 py-2 rounded-md bg-green-600 text-white text-sm font-medium hover:bg-green-700"
                        >
                            Submit Paper
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}
