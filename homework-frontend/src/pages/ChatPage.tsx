import React, { useEffect, useState, useRef } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchChats, sendChat } from "../features/chat/chatSlice"
import { logout } from "../features/user/userSlice"
import { RootState } from "../store"
import { useNavigate } from "react-router-dom"
import { VariableSizeList as List } from "react-window"

const ChatPage: React.FC = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { messages, status, error } = useSelector(
    (state: RootState) => state.chat,
  )
  const username = useSelector((state: RootState) => state.user.name || "User")
  const [message, setMessage] = useState("")
  const listRef = useRef<List>(null)

  useEffect(() => {
    dispatch(fetchChats() as any)
  }, [dispatch])

  useEffect(() => {
    if (listRef.current && messages.length > 0) {
      listRef.current.resetAfterIndex(0)
      listRef.current.scrollToItem(messages.length - 1, "end")
    }
  }, [messages.length])

  const handleSend = () => {
    if (message.trim()) {
      dispatch(sendChat(message) as any)
      setMessage("")
    }
  }

  const handleLogout = () => {
    dispatch(logout())
    navigate("/")
  }

  const getItemSize = (index: number) => {
    const lineCount = messages[index].body.split("\n").length
    return 40 + 20 * lineCount
  }

  const Row = ({
    index,
    style,
  }: {
    index: number
    style: React.CSSProperties
  }) => (
    <div style={{ ...style, overflowX: "hidden" }} className="message">
      <strong>{messages[index].username}:</strong>
      <div>
        {messages[index].body.split("\n").map((line, i) =>
          line ? (
            <p key={i} style={{ margin: "0 0 5px" }}>
              {line}
            </p>
          ) : (
            <br key={i} />
          ),
        )}
      </div>
    </div>
  )

  return (
    <div className="chat-container">
      <h2>Глобальный Чат (Вы вошли как {username})</h2>
      {error && <p className="error">{error}</p>}

      {messages.length === 0 && status !== "loading" && !error ? (
        <p>Нет сообщений. Будьте первым!</p>
      ) : (
        <List
          height={400}
          itemCount={messages.length}
          itemSize={getItemSize}
          width="100%"
          ref={listRef}
          style={{ overflowX: "hidden" }}
        >
          {Row}
        </List>
      )}

      {status === "loading" && messages.length > 0 && (
        <p>Отправка сообщения...</p>
      )}
      {status === "loading" && messages.length === 0 && (
        <p>Загрузка сообщений...</p>
      )}

      <textarea
        value={message}
        onChange={e => setMessage(e.target.value)}
        placeholder="Введите сообщение..."
        style={{
          minHeight: "50px",
          resize: "vertical",
          width: "100%",
          padding: "10px",
          borderRadius: "10px",
          color: "#fff",
          background: "rgba(255, 255, 255, 0.2)",
        }}
      />
      <button onClick={handleSend} className="send-btn">
        Отправить
      </button>
      <button onClick={handleLogout} className="logout-btn">
        Выйти
      </button>
    </div>
  )
}

export default ChatPage
