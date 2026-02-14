// src/api/axiosInstance.js
import axios from 'axios';

axios.post('https://reqres.in/api/workintech', content) // Veriyi gönderiyoruz
  .then(res => {
    console.log("Sunucu Yanıtı:", res.data);
  })
  .catch(err => {
    console.error("Hata Detayı:", err);
  });