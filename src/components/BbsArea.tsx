
export const BbsArea: React.FC = () => {
  const containerStyle = {
    width: 800,
    height: 500,
    backgroundColor: '#F0F0DB',
    whiteSpace: 'pre-wrap',
    fontFamily: 'inherit'
  }

  // テストデータ
  const list = testdata;

  return (
    <>
      <div style={containerStyle}>
        <table>
          <thead>
            <tr>
              <th>id</th>
              <th>投稿者名</th>
              <th>コメント</th>
              <th>作成日</th>
            </tr>
          </thead>
          <tbody>
            {
              list.map((data) => {
                return (
                  <tr>
                    <th>{data.commentId}</th>
                    <th>{data.username}</th>
                    <th>{data.comment}</th>
                    <th>{data.createdAt}</th>
                  </tr>
                )
              })
            }
          </tbody>
        </table>
      </div>
    </>
  )
}

//テストデータ
const testdata = [
  {
    commentId: 1,
    comment: 'コメント1-1',
    userId: 'user001',
    username: 'ユーザ001',
    createdAt: '2026-02-01T07:00:00+09:00',
    updatedAt: '',
    deletedAt: ''
  },
  {
    commentId: 2,
    comment: 'コメント1-2',
    userId: 'user001',
    username: 'ユーザ001',
    createdAt: '2026-02-01T08:11:11+09:00',
    updatedAt: '',
    deletedAt: ''
  },
  {
    commentId: 3,
    comment: 'コメント1-3',
    userId: 'user001',
    username: 'ユーザ001',
    createdAt: '2026-02-01T09:22:22+09:00',
    updatedAt: '',
    deletedAt: ''
  },
  {
    commentId: 4,
    comment: 'コメント2-1',
    userId: 'user002',
    username: 'ユーザ002',
    createdAt: '2026-02-01T10:33:33+09:00',
    updatedAt: '',
    deletedAt: ''
  },
  {
    commentId: 5,
    comment: 'コメント2-2',
    userId: 'user002',
    username: 'ユーザ002',
    createdAt: '2026-02-01T11:44:44+09:00',
    updatedAt: '',
    deletedAt: ''
  }
]