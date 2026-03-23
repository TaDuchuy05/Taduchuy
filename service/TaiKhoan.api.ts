import api from './api';

export interface TaiKhoan {
   id?: number;
  tendangnhap?: string;
  matkhau?: string;
  hoten?: string;
  vaitro?: number;
 
}

export const getTaiKhoan = async () => {
  const reponse = await api.get('/taikhoan');
  return reponse.data;
};