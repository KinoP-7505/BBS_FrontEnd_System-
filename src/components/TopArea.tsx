import { Box, Button, Grid } from "@mui/material";
import { useState } from "react"
import { useAxiosStore } from "../util/ManageAxios";
import type { Try } from "@mui/icons-material";
import { fetcher } from "../util/AxiosUtil";
import type { BbsCommentItem, BbsCommentResponse } from "../util/BbsTypes";
import useSWR from "swr";
import useSWRMutation from "swr/mutation";

export const TopArea: React.FC = () => {
  const containerStyle = {
    width: 700,
    height: 60,
    backgroundColor: '#E1D9BC',
    whiteSpace: 'pre-wrap',
    fontFamily: 'inherit'
  }

  const [username, setUsername] = useState('ユーザ００１');

  const axiosStore = useAxiosStore();
  const commentSWR = useSWRMutation<BbsCommentResponse>('/getCommentList', fetcher)


  // コメントリスト読み込み
  const readComment = async () => {
    try {
      const res = await commentSWR.trigger();

      if (res) {
        // データを格納
        console.log('BbsCommentResponse');
        console.log(res);
        axiosStore.setBbsCommentList(res.bbsComentList);
      }

    } catch (e) {
      console.log('通信エラー:', e);
    }
  }

  return (
    <>
      <Box sx={{ width: 700, margin: 1, border: 1 }}>
        <Grid container sx={{ padding: 1, bgcolor: '#baffd9' }} >
          <Grid size={3} sx={{}}>
            掲示板
          </Grid>
          <Grid size={6} sx={{}}>
            ユーザ名：{username}
          </Grid>
          <Grid size={3} sx={{}}>
            <Button onClick={() => readComment()} disabled={commentSWR.isMutating}>再読込</Button>
          </Grid>
        </Grid>
      </Box>
    </>
  )
}