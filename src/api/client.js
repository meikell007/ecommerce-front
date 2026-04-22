import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api'; // preguntarle a sarmiento si esta bien la url, o si es otra, o si se puede configurar en un .env para no hardcodearla aca

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default client;