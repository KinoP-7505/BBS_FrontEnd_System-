
// BbsComment型
export type BbsCommentItem = {
  commentId: number;
  comment: string;
  userId: string;
  username: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string;
}

export type BbsProps = {
  commentList: BbsCommentItem[];
}



export type BbsCommentProps = {
  bbsComment: BbsCommentItem;
}
