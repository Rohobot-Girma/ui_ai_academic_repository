import { Link } from "react-router-dom";
import { Download, Quote } from "lucide-react";

export interface Paper {
    id: string;
    title: string;
    authors: string[];
    abstract: string;
    date: string;
    citations: number;
    category: string;
}

export function PaperCard({ paper }: { paper: Paper }) {
    return (
        <div className="group border border-border rounded-md bg-surface p-4 hover:border-primary/50 transition-colors">
            <div className="flex justify-between items-start gap-4">
                <div className="space-y-2 flex-1">
                    {/* Metadata Header */}
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="font-semibold text-primary">{paper.category.toUpperCase()}</span>
                        <span>•</span>
                        <span>{paper.date}</span>
                        <span>•</span>
                        <span>{paper.citations} citations</span>
                    </div>

                    {/* Title */}
                    <Link to={`/paper/${paper.id}`} className="block">
                        <h3 className="text-lg font-semibold text-primary group-hover:underline decoration-primary underline-offset-4 leading-tight">
                            {paper.title}
                        </h3>
                    </Link>

                    {/* Authors */}
                    <p className="text-sm text-foreground">
                        {paper.authors.join(", ")}
                    </p>

                    {/* Abstract Snippet */}
                    <p className="text-sm text-muted-foreground font-serif leading-relaxed line-clamp-2">
                        {paper.abstract}
                    </p>
                </div>

                {/* Actions (Visible on hover or distinct) */}
                <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 hover:bg-accent/10 rounded-md text-primary" aria-label="Download PDF">
                        <Download className="w-4 h-4" />
                    </button>
                    <button className="p-2 hover:bg-accent/10 rounded-md text-primary" aria-label="Cite">
                        <Quote className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}
