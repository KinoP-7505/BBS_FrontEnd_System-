import { Box, Grid } from "@mui/material"
import type { BbsCommentProps } from "../util/BbsTypes"

export const BbsComment: React.FC<BbsCommentProps> = (
  { bbsComment: { commentId, comment, username, createdAt, updatedAt } }
) => {

  const atTime = () => {
    if (updatedAt === createdAt || updatedAt.length === 0) {
      return createdAt
    } else {
      return updatedAt
    }

  }

  return (
    <>
      <Box sx={{ width: 600, margin: 1, border: 1 }}>
        <Grid container >
          <Grid size={1} sx={{ padding: 1, bgcolor: '#e0ffff' }}>
            {commentId}
          </Grid>
          <Grid size={6} sx={{ padding: 1, bgcolor: '#e0ffff' }} >
            {username}
          </Grid>
          <Grid size={5} sx={{ padding: 1, bgcolor: '#e0ffff' }}>
            {atTime()}
          </Grid>
          <Grid sx={{ padding: 1 }}>
            {comment}
            
          </Grid>
        </Grid>
      </Box >
    </>
  )
}