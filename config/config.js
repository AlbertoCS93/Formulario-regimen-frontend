const API_BASE_URL = 'http://127.0.0.1:8000/api/';
// const API_BASE_URL = 'https://api.control010.com/api/';
axios.defaults.baseURL = API_BASE_URL;
axios.defaults.headers.common['Content-Type'] = 'application/json';
