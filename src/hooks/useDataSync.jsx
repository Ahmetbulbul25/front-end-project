// src/hooks/useDataSync.js
import { useEffect } from 'react';
import { api } from '../api/axiosInstance';

export const useDataSync = (data) => {
  useEffect(() => {
    // Veriyi reqres.in servisine gönderiyoruz (Önceliği en düşük kısımdır)
    api.post('/workintech', data)
      .then(res => {
        console.log("Sunucudan gelen yanıt (POST):", res.data);
        // İsterseniz burada bir "Başarı" state'i tutabilirsiniz
      })
      .catch(err => {
        console.error("Dış servis hatası:", err);
      });
  }, [data]); // Veri her değiştiğinde (dil değişimi vb.) tetiklenir
};