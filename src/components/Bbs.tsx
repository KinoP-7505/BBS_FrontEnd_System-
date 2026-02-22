import { TopArea } from "./TopArea"
import { BbsArea } from "./BbsArea"

export const Bbs: React.FC = () => {
  const containerStyle = {
    display: 'flex',
    alignContent: 'flex-start',
    flexDirection: 'column' as const, // 要素を縦に並べる
    flexWrap: 'wrap' as const,
    width: '100%',
    minHeight: '100vh',
    backgroundColor: '#ffffff',
    whiteSpace: 'pre-wrap',
    fontFamily: 'inherit'
  }

  return (
    <>
      <div style={containerStyle} >
        <div>
          <TopArea />
        </div>
        <div>
          <BbsArea />
        </div>
      </div >
    </>
  )
}