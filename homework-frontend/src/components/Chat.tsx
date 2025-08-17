import React, { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchChats, sendChat } from "../features/chat/chatSlice"
import { RootState } from "../store"
import { FixedSizeList as List } from "react-window"

const Chat: React.FC = () => {
  const dispatch = useDispatch()
  const messages = useSelector((state: RootState) => state.chat.messages)
  const username = useSelector((state: RootState) => state.user.username)
  const [message, setMessage] = useState("")

  useEffect(() => {
    dispatch(fetchChats() as any)
  }, [dispatch])

  const handleSend = () => {
    dispatch(sendChat(message) as any)
    setMessage("")
    dispatch(fetchChats() as any)
  }

  const Row = ({
    index,
    style,
  }: {
    index: number
    style: React.CSSProperties
  }) => (
    <div style={style}>
      <strong>{messages[index].username}:</strong> {messages[index].body}
    </div>
  )

  return (
    <div>
      <h2>Global Chat (Logged as {username})</h2>
      <List height={400} itemCount={messages.length} itemSize={35} width={300}>
        {Row}
      </List>
      <input
        value={message}
        onChange={e => setMessage(e.target.value)}
        placeholder="Type message"
      />
      <button onClick={handleSend}>Send</button>
    </div>
  )
}

export default Chat
