import { useState } from "react";
import { Check, X, AlertTriangle, FileText, BarChart3 } from "lucide-react";

type PaperStatus = "pending" | "published" | "rejected";

interface FlaggedPaper {
    id: string;
    title: string;
    author: string;
    date: string;
    status: PaperStatus;
    plagiarismScore: number; // Mock Similarity Score
}

const MOCK_DATA: FlaggedPaper[] = [
    { id: "101", title: "Novel Approaches to ML", author: "John Doe", date: "2024-03-10", status: "pending", plagiarismScore: 12 },
    { id: "102", title: "Copy of Famous Paper", author: "Jane Smith", date: "2024-03-11", status: "pending", plagiarismScore: 85 },
    { id: "103", title: "Quantum Computing Basics", author: "Alice Johnson", date: "2024-03-09", status: "published", plagiarismScore: 5 },
];

export default function AdminPage() {
    const [papers, setPapers] = useState<FlaggedPaper[]>(MOCK_DATA);

    const handleAction = (id: string, action: "approve" | "reject") => {
        setPapers(papers.map(p =>
            p.id === id ? { ...p, status: action === "approve" ? "published" : "rejected" } : p
        ));
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-primary">Admin Dashboard</h1>
                <div className="flex gap-4">
                    <div className="bg-surface p-4 rounded-md border shadow-sm flex items-center gap-3">
                        <div className="p-2 bg-yellow-100 rounded-full text-yellow-600">
                            <AlertTriangle className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground">Pending Reviews</p>
                            <p className="text-xl font-bold">2</p>
                        </div>
                    </div>
                    <div className="bg-surface p-4 rounded-md border shadow-sm flex items-center gap-3">
                        <div className="p-2 bg-red-100 rounded-full text-red-600">
                            <BarChart3 className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground">High Plagiarism</p>
                            <p className="text-xl font-bold">1</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-surface rounded-lg border shadow-sm overflow-hidden">
                <div className="p-6 border-b">
                    <h2 className="text-lg font-semibold">Moderation Queue</h2>
                    <p className="text-sm text-muted-foreground">Review and approve pending submissions.</p>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-muted/50 text-muted-foreground font-medium border-b">
                            <tr>
                                <th className="px-6 py-4">Paper Title</th>
                                <th className="px-6 py-4">Author</th>
                                <th className="px-6 py-4">Plagiarism Score</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {papers.map((paper) => (
                                <tr key={paper.id} className="hover:bg-muted/5">
                                    <td className="px-6 py-4 font-medium flex items-center gap-2">
                                        <FileText className="w-4 h-4 text-primary" />
                                        {paper.title}
                                    </td>
                                    <td className="px-6 py-4">{paper.author}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-full bg-gray-200 rounded-full h-2.5 max-w-[100px]">
                                                <div
                                                    className={`h-2.5 rounded-full ${paper.plagiarismScore > 20 ? 'bg-red-500' : 'bg-green-500'}`}
                                                    style={{ width: `${paper.plagiarismScore}%` }}
                                                ></div>
                                            </div>
                                            <span className={`font-bold ${paper.plagiarismScore > 20 ? 'text-red-500' : 'text-green-600'}`}>
                                                {paper.plagiarismScore}%
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium 
                                            ${paper.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                paper.status === 'published' ? 'bg-green-100 text-green-800' :
                                                    'bg-red-100 text-red-800'}`}>
                                            {paper.status.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right space-x-2">
                                        {paper.status === 'pending' && (
                                            <>
                                                <button
                                                    onClick={() => handleAction(paper.id, "approve")}
                                                    className="p-1 hover:bg-green-100 text-green-600 rounded"
                                                    title="Approve"
                                                >
                                                    <Check className="w-5 h-5" />
                                                </button>
                                                <button
                                                    onClick={() => handleAction(paper.id, "reject")}
                                                    className="p-1 hover:bg-red-100 text-red-600 rounded"
                                                    title="Reject"
                                                >
                                                    <X className="w-5 h-5" />
                                                </button>
                                            </>
                                        )}
                                        {paper.status !== 'pending' && <span className="text-muted-foreground">-</span>}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
