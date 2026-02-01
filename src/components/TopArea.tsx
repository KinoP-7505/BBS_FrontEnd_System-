import { useState } from "react"

export const TopArea: React.FC = () => {
  const containerStyle = {
    width: 800,
    height: 60,
    backgroundColor: '#E1D9BC',
    whiteSpace: 'pre-wrap',
    fontFamily: 'inherit'
  }

  const [username, setUsername] = useState('ユーザ名');

  return (
    <>
      <div style={containerStyle} >
        <div style={{ display: "flex", gap: 100 }}>
          <div style={{ padding: 16, fontSize: 20 }}>
            掲示板    ユーザ名：{username}
          </div>
        </div>
      </div>
    </>
  )
}