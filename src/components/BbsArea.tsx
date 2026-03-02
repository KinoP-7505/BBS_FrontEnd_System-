import { Box, Stack } from "@mui/material";
import { BbsComment } from "./BbsComment";
import type { BbsCommentItem } from "../util/BbsTypes";
import { useAxiosStore } from "../util/ManageAxios";

export const BbsArea: React.FC = () => {

  const axiosStore = useAxiosStore();

  // テストデータ
  const list = axiosStore.bbsCommentList;

  return (
    <>
      <Box sx={{
        display: 'flex',
        justifyContent: 'center',
        // alignItems: 'center',
        height: 300,
        // border: '1px solid grey',

        width: 700
      }}>
        <Stack spacing={1}>
          {
            list.map((data: BbsCommentItem) => {
              // console.log(data);
              return (
                <BbsComment bbsComment={data} />
              )
            })
          }

        </Stack>
      </Box>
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