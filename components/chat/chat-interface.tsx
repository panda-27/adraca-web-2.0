'use client';

import { useChat } from 'ai/react';
import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { StatusCard } from './status-card';
import { X, MessageSquare, Send, ShieldCheck, Zap, Activity } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export function ChatInterface() {
    const [isOpen, setIsOpen] = useState(false);

    // FIX: Destructure hook correctly to prevent 'property does not exist' errors
    const { messages, input, handleInputChange, handleSubmit, append } = useChat({
        maxSteps: 5,
    });

    return (
        <>
            {/* 1. THE FLOATING ORB */}
            <AnimatePresence>
                {!isOpen && (
                    <motion.button
                        layoutId="chat-container"
                        onClick={() => setIsOpen(true)}
                        className="fixed bottom-6 right-6 w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center shadow-2xl z-50 hover:bg-blue-700 transition-colors"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <MessageSquare className="text-white w-7 h-7" />
                    </motion.button>
                )}
            </AnimatePresence>

            {/* 2. THE CHAT WINDOW */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        layoutId="chat-container"
                        className="fixed bottom-6 right-6 w-[90vw] md:w-[420px] h-[650px] bg-white rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col border border-slate-200"
                    >
                        {/* Header */}
                        <div className="p-4 bg-slate-50 border-b flex justify-between items-center">
                            <div className="flex items-center gap-2">
                                <ShieldCheck className="w-5 h-5 text-blue-600" />
                                <span className="font-bold text-slate-800">Adraca AI</span>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-slate-200 rounded">
                                <X className="w-5 h-5 text-slate-500" />
                            </button>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-4 bg-slate-50/50">

                            {/* WELCOME SCREEN (Visible when no messages) */}
                            {messages.length === 0 && (
                                <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                                        <Activity className="w-8 h-8 text-blue-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-800">Welcome to Adraca</h3>
                                        <p className="text-sm text-slate-500 max-w-[200px] mx-auto mt-2">
                                            I am your Sovereign Architect. How can I assist you today?
                                        </p>
                                    </div>
                                    {/* Quick Chips */}
                                    <div className="flex flex-col gap-2 w-full px-10">
                                        <button
                                            onClick={() => append({ role: 'user', content: 'Check system status' })}
                                            className="text-xs bg-white border border-slate-200 p-3 rounded-lg hover:border-blue-500 hover:text-blue-600 transition-colors flex justify-between items-center group"
                                        >
                                            <span>Check System Status</span>
                                            <Zap className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* MESSAGES */}
                            {messages.map((m) => (
                                <div key={m.id} className={`flex mb-4 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${m.role === 'user' ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-800'
                                        }`}>
                                        {/* Markdown Rendered Content */}
                                        <div className={`text-sm leading-relaxed ${m.role === 'user' ? 'prose prose-invert prose-sm' : 'prose prose-slate prose-sm'
                                            } max-w-none`}>
                                            <ReactMarkdown
                                                remarkPlugins={[remarkGfm]}
                                                components={{
                                                    // Override default elements to fit the chat bubble style
                                                    p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                                                    ul: ({ children }) => <ul className="list-disc pl-4 mb-2 space-y-1">{children}</ul>,
                                                    ol: ({ children }) => <ol className="list-decimal pl-4 mb-2 space-y-1">{children}</ol>,
                                                    li: ({ children }) => <li className="mb-1">{children}</li>,
                                                    a: ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer" className="text-blue-400 underline">{children}</a>,
                                                    strong: ({ children }) => <span className="font-bold">{children}</span>,
                                                    h1: ({ children }) => <h1 className="text-lg font-bold mb-2">{children}</h1>,
                                                    h2: ({ children }) => <h2 className="text-base font-bold mb-2">{children}</h2>,
                                                    h3: ({ children }) => <h3 className="text-sm font-bold mb-1">{children}</h3>,
                                                    code: ({ children }) => <code className="bg-slate-100 px-1 py-0.5 rounded text-xs">{children}</code>,
                                                }}
                                            >
                                                {m.content}
                                            </ReactMarkdown>
                                        </div>
                                        {m.toolInvocations?.map((toolCall) => {
                                            if (toolCall.state === 'result' && toolCall.toolName === 'getSystemStatus') {
                                                return <div key={toolCall.toolCallId} className="mt-2"><StatusCard {...toolCall.result} /></div>;
                                            }
                                            return null;
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Input */}
                        <form onSubmit={handleSubmit} className="p-4 bg-white border-t">
                            <div className="relative">
                                <input
                                    className="w-full p-3 pr-10 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    value={input}
                                    onChange={handleInputChange}
                                    placeholder="Ask Adraca..."
                                />
                                <button type="submit" className="absolute right-2 top-2 p-1.5 bg-blue-600 text-white rounded-lg">
                                    <Send className="w-3 h-3" />
                                </button>
                            </div>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
