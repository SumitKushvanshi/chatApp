import React,{useState,useEffect} from 'react'
import { io } from "socket.io-client";

const socket = io("https://chatbackend-p41o.onrender.com");

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
 

   useEffect(() => {
    socket.on("chatMessage", (msg) => {
      console.log("📩 Received:", msg);
      setChat((prev) => [...prev, msg]);
    });

    return () => {
      socket.off("chatMessage");
    };
  }, []);

    const sendMessage = () => {
    if (message.trim() !== "") {
      socket.emit("chatMessage", message);
      setMessage("");
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "auto" }}>
      <h2>💬 Live Chat</h2>

      {/* Chat Box */}
      <div style={{ border: "1px solid gray", padding: "10px", height: "250px", overflowY: "auto" }}>
        {
        chat.map((c, i) => (
          <p key={i}>{c}</p>
         
        ))
        // console.log(chat)
        }
      </div>

      {/* Input */}
      <div style={{ marginTop: "10px" }}>
        <input
          type="text"
          value={message}
          placeholder="Type message..."
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          style={{ width: "70%", padding: "8px" }}
        />
        <button onClick={sendMessage} style={{ padding: "8px", marginLeft: "5px" }}>
          Send
        </button>
      </div>
    </div>
  )
}

export default App