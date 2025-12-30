import { useState } from "react";
import { Search, Filter, Loader2 } from "lucide-react";
import { PaperCard, type Paper } from "@/components/paper-card";
import { useSearchParams } from "react-router-dom";

// Mock Data
const MOCK_PAPERS: Paper[] = [
    {
        id: "1",
        title: "Attention Is All You Need",
        authors: ["Ashish Vaswani", "Noam Shazeer", "Niki Parmar"],
        abstract: "The dominant sequence transduction models are based on complex recurrent or convolutional neural networks that include an encoder and a decoder. The best performing models also connect the encoder and decoder through an attention mechanism. We propose a new simple network architecture, the Transformer, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely.",
        date: "2017-06-12",
        citations: 123456,
        category: "cs.CL"
    },
    {
        id: "2",
        title: "BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding",
        authors: ["Jacob Devlin", "Ming-Wei Chang", "Kenton Lee", "Kristina Toutanova"],
        abstract: "We introduce a new language representation model called BERT, which stands for Bidirectional Encoder Representations from Transformers. Unlike recent language representation models, BERT is designed to pre-train deep bidirectional representations from unlabeled text by jointly conditioning on both left and right context in all layers.",
        date: "2018-10-11",
        citations: 89000,
        category: "cs.CL"
    },
    {
        id: "3",
        title: "Deep Residual Learning for Image Recognition",
        authors: ["Kaiming He", "Xiangyu Zhang", "Shaoqing Ren", "Jian Sun"],
        abstract: "Deeper neural networks are more difficult to train. We present a residual learning framework to ease the training of networks that are substantially deeper than those used previously. We explicitly reformulate the layers as learning residual functions with reference to the layer inputs, instead of learning unreferenced functions.",
        date: "2015-12-10",
        citations: 150000,
        category: "cs.CV"
    }
];

export default function SearchPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [query, setQuery] = useState(searchParams.get("q") || "");
    const [results, setResults] = useState<Paper[]>(MOCK_PAPERS);
    const [isSearching, setIsSearching] = useState(false);

    // Flow 5: Semantic Search (Mocked)
    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;

        setSearchParams({ q: query });
        setIsSearching(true);

        // Simulate "Embedding Generation" and "Vector Search" delay
        await new Promise(r => setTimeout(r, 1200));

        // Mock filtering (in real app, this is vector search)
        const filtered = MOCK_PAPERS.filter(p =>
            p.title.toLowerCase().includes(query.toLowerCase()) ||
            p.abstract.toLowerCase().includes(query.toLowerCase())
        );

        setResults(filtered);
        setIsSearching(false);
    };

    return (
        <div className="space-y-8">
            {/* Search Header */}
            <div className="space-y-6">
                <h1 className="text-3xl font-bold text-primary">Search Repository</h1>

                <form onSubmit={handleSearch} className="flex gap-4 max-w-2xl">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search for papers, authors, or topics..."
                            className="w-full h-10 rounded-md border border-input bg-surface pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={isSearching}
                        className="px-6 py-2 bg-primary text-white rounded-md font-medium hover:bg-primary-hover disabled:opacity-70 flex items-center gap-2"
                    >
                        {isSearching ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                        Search
                    </button>
                    <button type="button" className="p-2 border rounded-md hover:bg-accent/10" aria-label="Filters">
                        <Filter className="w-5 h-5 text-muted-foreground" />
                    </button>
                </form>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {/* Filters Sidebar (Stub) */}
                <div className="hidden md:block space-y-6 md:col-span-1 border-r pr-6">
                    <div>
                        <h3 className="font-semibold mb-3 text-sm uppercase tracking-wider text-muted-foreground">Subject</h3>
                        <div className="space-y-2 text-sm">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" className="rounded border-gray-300" defaultChecked />
                                Computer Science
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" className="rounded border-gray-300" />
                                Physics
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" className="rounded border-gray-300" />
                                Mathematics
                            </label>
                        </div>
                    </div>
                    <div>
                        <h3 className="font-semibold mb-3 text-sm uppercase tracking-wider text-muted-foreground">Date Range</h3>
                        <div className="space-y-2 text-sm">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="radio" name="date" className="border-gray-300" defaultChecked />
                                Anytime
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="radio" name="date" className="border-gray-300" />
                                Past Year
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="radio" name="date" className="border-gray-300" />
                                Past 5 Years
                            </label>
                        </div>
                    </div>
                </div>

                {/* Results */}
                <div className="md:col-span-3 space-y-4">
                    <div className="flex justify-between items-center pb-4 border-b">
                        <p className="text-sm text-muted-foreground">
                            {isSearching ? "Searching..." : `Showing ${results.length} results`}
                        </p>
                        <select className="text-sm border rounded p-1 bg-surface">
                            <option>Relevance</option>
                            <option>Newest First</option>
                            <option>Most Cited</option>
                        </select>
                    </div>

                    {isSearching ? (
                        <div className="py-20 text-center">
                            <Loader2 className="w-8 h-8 text-primary animate-spin mx-auto mb-4" />
                            <p className="text-muted-foreground">Searching semantic vectors...</p>
                        </div>
                    ) : results.length > 0 ? (
                        results.map(paper => (
                            <PaperCard key={paper.id} paper={paper} />
                        ))
                    ) : (
                        <div className="py-20 text-center border-2 border-dashed rounded-lg">
                            <Search className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                            <h3 className="text-lg font-medium">No results found</h3>
                            <p className="text-muted-foreground">Try adjusting your search terms or filters.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
