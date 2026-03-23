import api from "./api";

export interface Sanpham {
  id?: number;
  tensanpham?: string;
  gia?: number;
  soluong?: number;
  mota?: string;
  danhmucid?: number;
}

export const getSanpham = async () => {
  const response = await api.get("/sanpham");
  return response.data;
};
