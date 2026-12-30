
import { Bot, User } from "lucide-react";

function ChatMessage({ message }) {
    const isUser = message.role === "user";

    return (
        <div className={`message-row ${isUser ? "user-row" : "ai-row"}`}>
            <div className="message-avatar">
                {isUser ? <User size={19} /> : <Bot size={19} />}
            </div>

            <div className={`message-bubble ${isUser ? "user-bubble" : "ai-bubble"}`}>
                <span className="message-label">
                    {isUser ? "You" : "Gemini AI"}
                </span>

                <p>{message.content}</p>
            </div>
        </div>
    );
}

export default ChatMessage;
