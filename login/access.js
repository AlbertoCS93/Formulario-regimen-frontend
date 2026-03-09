const token = localStorage.getItem("token");

if (!token) {
  window.location.href = "../login/auth.html";
} else {
  // axios.get("https://api.control010.com/api/user", {
  axios.get("user", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }).then(response => {
    // console.log("Usuario logeado:", response.data);
    // window.location.href = "../home/home.php";
  }).catch(() => {
    // Token inválido → limpiar y redirigir
    localStorage.removeItem("token");
    window.location.href = "../login/auth.html";
  });
}