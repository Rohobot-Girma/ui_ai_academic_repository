import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
    id: string;
    role: "user" | "bot";
    text: string;
}

export function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { id: "1", role: "bot", text: "Hello! I'm your research assistant. Ask me anything about the papers in this repository." }
    ]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping, isOpen]);

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg: Message = { id: Date.now().toString(), role: "user", text: input };
        setMessages(prev => [...prev, userMsg]);
        setInput("");
        setIsTyping(true);

        // Flow 6: RAG Query Simulation
        // 1. Retrieve Context (Simulated delay)
        await new Promise(r => setTimeout(r, 1000));

        // 2. LLM Generation (Simulated delay)
        await new Promise(r => setTimeout(r, 2000));

        const botMsg: Message = {
            id: (Date.now() + 1).toString(),
            role: "bot",
            text: `Based on the papers "Attention Is All You Need" and "BERT", this concept relates to... (Mock RAG Response for: "${userMsg.text}")`
        };

        setMessages(prev => [...prev, botMsg]);
        setIsTyping(false);
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                    "fixed bottom-6 right-6 p-4 rounded-full shadow-lg transition-all duration-200 z-50",
                    isOpen ? "bg-red-500 hover:bg-red-600 text-white rotation-90" : "bg-primary hover:bg-primary-hover text-white"
                )}
                aria-label="Toggle Chat"
            >
                {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
            </button>

            {isOpen && (
                <div className="fixed bottom-24 right-6 w-[350px] md:w-[400px] h-[500px] bg-surface border border-border rounded-lg shadow-xl flex flex-col z-50 animate-in slide-in-from-bottom-5 fade-in">
                    {/* Header */}
                    <div className="p-4 border-b bg-primary text-white rounded-t-lg flex items-center gap-2">
                        <Bot className="w-5 h-5" />
                        <h3 className="font-semibold">Research Assistant</h3>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={scrollRef}>
                        {messages.map((msg) => (
                            <div key={msg.id} className={cn("flex gap-2", msg.role === "user" ? "justify-end" : "justify-start")}>
                                {msg.role === "bot" && (
                                    <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                                        <Bot className="w-5 h-5 text-accent" />
                                    </div>
                                )}
                                <div className={cn(
                                    "max-w-[80%] rounded-lg p-3 text-sm",
                                    msg.role === "user" ? "bg-primary text-white" : "bg-accent/10 text-foreground"
                                )}>
                                    {msg.text}
                                </div>
                                {msg.role === "user" && (
                                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                                        <User className="w-5 h-5 text-primary" />
                                    </div>
                                )}
                            </div>
                        ))}
                        {isTyping && (
                            <div className="flex gap-2 justify-start">
                                <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                                    <Bot className="w-5 h-5 text-accent" />
                                </div>
                                <div className="bg-accent/10 rounded-lg p-3 text-sm flex gap-1 items-center">
                                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></span>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Input */}
                    <form onSubmit={handleSend} className="p-4 border-t bg-background rounded-b-lg">
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Ask a question..."
                                className="flex-1 h-10 rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                            />
                            <button
                                type="submit"
                                disabled={!input.trim() || isTyping}
                                className="p-2 bg-primary text-white rounded-md hover:bg-primary-hover disabled:opacity-50"
                            >
                                <Send className="w-5 h-5" />
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </>
    );
}
