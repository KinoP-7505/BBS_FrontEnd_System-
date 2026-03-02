import axios from "axios";
import { create } from "zustand";
import type { BbsCommentItem } from "./BbsTypes";

const baseUrl = 'http://127.0.0.1:8080/api'; // 接続先ドメイン+API
const endPoint = {
  getCommentList: '/getCommentList'
}

// Axiosクライアント
const axiosClient = () => {
  // Axiosクリエイト
  const instanceAxios = axios.create({
    baseURL: baseUrl,
    timeout: 5000, // 5000ms
    // headers: {
    //   Authorization: auth,
    //   'Content-Type': 'application/json;charset=UTF-8',
    // }
  })

  return instanceAxios;
}

// Axios状態
type AxiosState = {
  isLoading: boolean; // リクエスト状態
  setIsLoading: (loading: boolean) => void; // セッター
  bbsCommentList: BbsCommentItem[]; // BBSコメントList
  setBbsCommentList: (list: BbsCommentItem[]) => void; // セッター
}

// Axios通信系のZustand Store
export const useAxiosStore = create<AxiosState>()((set, get) => ({
  //初期値
  isLoading: false,
  bbsCommentList: [],
  // SETTER
  setIsLoading: (isLoading) => set(_state => ({ isLoading: isLoading })),
  setBbsCommentList: (list) => set(_state => ({ bbsCommentList: list })),
  // コメントリスト取得API
}))