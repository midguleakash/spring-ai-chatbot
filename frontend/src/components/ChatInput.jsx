
import { Send } from "lucide-react";

function ChatInput({ value, onChange, onSend, loading }) {
    const handleSubmit = (event) => {
        event.preventDefault();
        onSend();
    };

    return (
        <form className="chat-input-form" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Ask me anything..."
                value={value}
                onChange={(event) => onChange(event.target.value)}
                disabled={loading}
            />

            <button
                type="submit"
                disabled={loading || !value.trim()}
                aria-label="Send message"
            >
                <Send size={19} />
            </button>
        </form>
    );
}

export default ChatInput;
