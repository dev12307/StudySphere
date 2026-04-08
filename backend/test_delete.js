const axios = require('axios');
axios.delete('http://localhost:5001/api/subjects/invalid_id')
  .then(res => console.log('Response:', res.status))
  .catch(err => console.log('Error:', err.response ? err.response.status : err.message));
