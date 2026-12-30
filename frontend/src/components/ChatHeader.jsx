
import { Bot, Sparkles } from "lucide-react";

function ChatHeader() {
    return (
        <header className="chat-header">
            <div className="brand">
                <div className="brand-icon">
                    <Bot size={26} />
                </div>

                <div>
                    <h2>Gemini AI Chatbot</h2>
                    <p>Powered by Spring AI</p>
                </div>
            </div>

            <div className="ai-badge">
                <Sparkles size={16} />
                AI Assistant
            </div>
        </header>
    );
}

export default ChatHeader;
