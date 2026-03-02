export type BbsCommentResponse = {
  bbsComentList: BbsCommentItem[];
  commentCount: number;
}


// BbsComment型
export type BbsCommentItem = {
  id: number;
  content: string;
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
