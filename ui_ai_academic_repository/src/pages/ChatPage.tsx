import { useState, useRef, useEffect } from 'react';
import { mockAIService } from '../services/mockData';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { ChatMessage } from '../types';
import { Send } from 'lucide-react';

export const ChatPage = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I can help you find information from the academic repository. Ask me anything about the projects and research papers.',
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!input.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      // Flow 6: RAG Query
      const response = await mockAIService.ragQuery(input);
      
      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.answer,
        citations: response.citations,
        timestamp: new Date().toISOString(),
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (err) {
      // Flow 6: Handle LLM timeout or errors
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'I apologize, but I encountered an error processing your request. Please try again or rephrase your question.',
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-page-title font-semibold mb-2">AI Chat Assistant</h1>
        <p className="text-text-secondary-light dark:text-text-secondary-dark mb-8">
          Ask questions about projects in the repository using RAG-powered AI
        </p>

        <div className="card-academic p-6 h-[600px] flex flex-col">
          <div className="flex-1 overflow-y-auto mb-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-4 ${
                    message.role === 'user'
                      ? 'bg-primary dark:bg-primary-dark text-white'
                      : 'bg-primary-light dark:bg-primary/20 text-text-primary-light dark:text-text-primary-dark'
                  }`}
                >
                  <p className="text-body whitespace-pre-wrap">{message.content}</p>
                  {message.citations && message.citations.length > 0 && (
                    <div className="mt-2 pt-2 border-t border-border-light dark:border-border-dark">
                      <p className="text-xs font-semibold mb-1">Sources:</p>
                      {message.citations.map((citation, idx) => (
                        <p key={idx} className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                          • {citation}
                        </p>
                      ))}
                    </div>
                  )}
                  <p className="text-xs text-text-muted-light dark:text-text-muted-dark mt-2">
                    {new Date(message.timestamp).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-primary-light dark:bg-primary/20 rounded-lg p-4">
                  <p className="text-text-secondary-light dark:text-text-secondary-dark">Thinking...</p>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question about the repository..."
              className="flex-1 px-4 py-2 border border-border-light dark:border-border-dark rounded-md bg-surface-light dark:bg-surface-dark text-text-primary-light dark:text-text-primary-dark focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primary-dark"
              disabled={loading}
            />
            <Button type="submit" disabled={loading || !input.trim()}>
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      </div>
    </Layout>
  );
};

