
import { useState } from "react";
import { Sparkles } from "lucide-react";

import ChatHeader from "./components/ChatHeader";
import ChatMessage from "./components/ChatMessage";
import ChatInput from "./components/ChatInput";
import { sendMessage } from "./services/aiApi";

import "./App.css";

function App() {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSend = async () => {
        const question = input.trim();

        if (!question || loading) return;

        setMessages((previous) => [
            ...previous,
            { role: "user", content: question },
        ]);

        setInput("");
        setLoading(true);
        setError("");

        try {
            const answer = await sendMessage(question);

            setMessages((previous) => [
                ...previous,
                { role: "assistant", content: answer },
            ]);
        } catch (err) {
            console.error("AI API error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to get a response. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="app-container">
            <div className="chat-container">
                <ChatHeader />

                <main className="chat-body">
                    {messages.length === 0 ? (
                        <div className="welcome-section">
                            <div className="welcome-icon">
                                <Sparkles size={35} />
                            </div>

                            <h1>Hello! How can I help you?</h1>

                            <p>
                                Ask questions about Java, Spring Boot,
                                programming or anything you want to learn.
                            </p>
                        </div>
                    ) : (
                        messages.map((message, index) => (
                            <ChatMessage
                                key={index}
                                message={message}
                            />
                        ))
                    )}

                    {loading && (
                        <div className="loading-message">
                            Gemini is thinking...
                        </div>
                    )}

                    {error && (
                        <div className="error-message">
                            {error}
                        </div>
                    )}
                </main>

                <footer className="chat-footer">
                    <ChatInput
                        value={input}
                        onChange={setInput}
                        onSend={handleSend}
                        loading={loading}
                    />

                    <p>AI-generated responses may contain mistakes.</p>
                </footer>
            </div>
        </div>
    );
}

export default App;
