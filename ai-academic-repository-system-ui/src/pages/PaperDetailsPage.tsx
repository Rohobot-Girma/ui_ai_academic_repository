import { useState } from "react";
import { Download, Share2, Star, User, Send, Flag } from "lucide-react";
import { cn } from "@/lib/utils";

const MOCK_PAPER = {
    id: "1",
    title: "Attention Is All You Need",
    authors: ["Ashish Vaswani", "Noam Shazeer", "Niki Parmar", "Jakob Uszkoreit", "Llion Jones", "Aidan N. Gomez", "Lukasz Kaiser", "Illia Polosukhin"],
    abstract: "The dominant sequence transduction models are based on complex recurrent or convolutional neural networks that include an encoder and a decoder. The best performing models also connect the encoder and decoder through an attention mechanism. We propose a new simple network architecture, the Transformer, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely. Experiments on two machine translation tasks show these models to be superior in quality while being more parallelizable and requiring significantly less time to train.",
    date: "2017-06-12",
    citations: 123456,
    category: "Computer Science > Computation and Language",
    pdfUrl: "#",
    reviews: [
        { id: 1, reviewer: "Faculty A", score: 9, comment: "Groundbreaking work." },
        { id: 2, reviewer: "Faculty B", score: 8, comment: "Excellent methodology." }
    ],
    comments: [
        { id: 1, user: "Student X", text: "This paper changed everything!" }
    ]
};

export default function PaperDetailsPage() {
    const [activeTab, setActiveTab] = useState<"details" | "reviews" | "discussion">("details");
    const [comment, setComment] = useState("");
    const [comments, setComments] = useState(MOCK_PAPER.comments);

    // Review State (Flow 7)
    const [reviewScore, setReviewScore] = useState(5);
    const [reviewText, setReviewText] = useState("");
    const [hasReviewed, setHasReviewed] = useState(false);

    const handlePostComment = (e: React.FormEvent) => {
        e.preventDefault();
        if (!comment.trim()) return;

        // Flow 8: Social - Mock moderation could happen here
        setComments([...comments, { id: Date.now(), user: "You", text: comment }]);
        setComment("");
    };

    const handleSubmitReview = (e: React.FormEvent) => {
        e.preventDefault();
        setHasReviewed(true);
        // Flow 7: Peer Review Submission logic
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
                {/* Header */}
                <div className="space-y-4">
                    <div className="text-sm text-primary font-medium">{MOCK_PAPER.category}</div>
                    <h1 className="text-3xl font-bold text-foreground leading-tight">{MOCK_PAPER.title}</h1>
                    <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                        {MOCK_PAPER.authors.map(author => (
                            <span key={author} className="bg-accent/10 text-foreground px-2 py-1 rounded-md">{author}</span>
                        ))}
                    </div>
                </div>

                {/* Tabs */}
                <div className="border-b flex gap-6 text-sm font-medium">
                    <button
                        onClick={() => setActiveTab("details")}
                        className={cn("pb-3 border-b-2 transition-colors", activeTab === "details" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground")}
                    >
                        Abstract & Details
                    </button>
                    <button
                        onClick={() => setActiveTab("reviews")}
                        className={cn("pb-3 border-b-2 transition-colors", activeTab === "reviews" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground")}
                    >
                        Peer Reviews ({MOCK_PAPER.reviews.length})
                    </button>
                    <button
                        onClick={() => setActiveTab("discussion")}
                        className={cn("pb-3 border-b-2 transition-colors", activeTab === "discussion" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground")}
                    >
                        Discussion ({comments.length})
                    </button>
                </div>

                {/* Content */}
                <div className="min-h-[400px]">
                    {activeTab === "details" && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
                            <div className="prose max-w-none font-serif text-lg leading-relaxed text-foreground/90">
                                <p>{MOCK_PAPER.abstract}</p>
                                <p className="mt-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                            </div>
                            <div className="flex gap-4">
                                <button className="flex items-center gap-2 bg-primary text-white px-6 py-2 rounded-md hover:bg-primary-hover">
                                    <Download className="w-4 h-4" /> Download PDF
                                </button>
                                <button className="flex items-center gap-2 border border-input px-6 py-2 rounded-md hover:bg-accent/10">
                                    <Share2 className="w-4 h-4" /> Cite / Share
                                </button>
                            </div>
                        </div>
                    )}

                    {activeTab === "reviews" && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2">
                            {/* Review Form */}
                            {!hasReviewed ? (
                                <div className="bg-surface border rounded-lg p-6 space-y-4">
                                    <h3 className="font-semibold flex items-center gap-2">
                                        <Star className="w-4 h-4 text-accent" /> Submit Peer Review
                                    </h3>
                                    <form onSubmit={handleSubmitReview} className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium mb-1">Score (1-10)</label>
                                            <input
                                                type="number"
                                                min="1" max="10"
                                                value={reviewScore}
                                                onChange={(e) => setReviewScore(Number(e.target.value))}
                                                className="w-20 h-9 rounded-md border border-input px-3"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-1">Feedback</label>
                                            <textarea
                                                value={reviewText}
                                                onChange={(e) => setReviewText(e.target.value)}
                                                className="w-full h-24 rounded-md border border-input px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary font-serif"
                                                placeholder="Write your review here..."
                                            />
                                        </div>
                                        <button className="bg-primary text-white px-4 py-2 rounded-md text-sm">Submit Review</button>
                                    </form>
                                </div>
                            ) : (
                                <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-md text-sm">
                                    Review submitted successfully!
                                </div>
                            )}

                            {/* Existing Reviews */}
                            <div className="space-y-4">
                                {MOCK_PAPER.reviews.map(review => (
                                    <div key={review.id} className="border-b last:border-0 pb-4">
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="font-semibold">{review.reviewer}</span>
                                            <span className="bg-accent/10 text-primary w-8 h-8 flex items-center justify-center rounded-full font-bold text-sm">
                                                {review.score}
                                            </span>
                                        </div>
                                        <p className="text-muted-foreground font-serif text-sm">{review.comment}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === "discussion" && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
                            <form onSubmit={handlePostComment} className="flex gap-4">
                                <div className="flex-1">
                                    <input
                                        type="text"
                                        value={comment}
                                        onChange={(e) => setComment(e.target.value)}
                                        className="w-full h-10 rounded-md border border-input px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Add to the discussion..."
                                    />
                                </div>
                                <button disabled={!comment.trim()} className="bg-primary text-white px-4 rounded-md hover:bg-primary-hover disabled:opacity-50">
                                    <Send className="w-4 h-4" />
                                </button>
                            </form>

                            <div className="space-y-6">
                                {comments.map(c => (
                                    <div key={c.id} className="flex gap-4 group">
                                        <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                                            <User className="w-4 h-4 text-accent" />
                                        </div>
                                        <div className="flex-1 space-y-1">
                                            <div className="flex items-center justify-between">
                                                <span className="font-semibold text-sm">{c.user}</span>
                                                <button className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-red-500">
                                                    <Flag className="w-3 h-3" />
                                                </button>
                                            </div>
                                            <p className="text-sm text-muted-foreground">{c.text}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
                <div className="bg-surface border rounded-lg p-6 space-y-4 shadow-sm sticky top-24">
                    <h3 className="font-semibold text-lg">Metadata</h3>
                    <div className="space-y-3 text-sm">
                        <div>
                            <span className="text-muted-foreground block text-xs uppercase tracking-wider">Publication Date</span>
                            <span>{MOCK_PAPER.date}</span>
                        </div>
                        <div>
                            <span className="text-muted-foreground block text-xs uppercase tracking-wider">DOI</span>
                            <span className="text-primary hover:underline cursor-pointer">10.1145/1234.5678</span>
                        </div>
                        <div>
                            <span className="text-muted-foreground block text-xs uppercase tracking-wider">Keywords</span>
                            <div className="flex flex-wrap gap-2 mt-1">
                                {["Attention", "Transformer", "NLP", "Deep Learning"].map(kw => (
                                    <span key={kw} className="bg-background border px-2 py-0.5 rounded text-xs text-muted-foreground">{kw}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
