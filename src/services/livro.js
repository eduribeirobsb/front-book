import axios from 'axios';

//Criando a conexão com a API - backend
const livrosAPI = axios.create({
    baseURL: 'http://localhost:7000/'
});


async function getLivros() {
    const response = await livrosAPI.get('/');
    return response.data;
}

export { getLivros };