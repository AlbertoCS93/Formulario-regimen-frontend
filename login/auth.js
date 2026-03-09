const { createApp } = Vue
const { createVuetify } = Vuetify

const app = createApp({
  data() {
    return {
      email: '',
      password: ''
    }
  },
  methods: {
    async login() {
      try {
        // const response = await axios.post("https://api.control010.com/api/login", {
        const response = await axios.post("login", {
          email: this.email,
          password: this.password
        })

        // Guardar token en localStorage
        localStorage.setItem("token", response.data.token)

        // Redirigir al home
        window.location.href = "../home/home.html"
      } catch (error) {
        this.error("Credenciales inválidas. Por favor, inténtelo de nuevo.");
      }
    },
    error(message){
      Swal.fire({
        title: "Error",
        text: message,
        icon: "error",
        confirmButtonColor: "#3085d6",
        confirmButtonText: "Aceptar",
        didRender: () => {
          Swal.getConfirmButton().style.color = "#fff";
        }
      });
    },
  }
})

const vuetify = createVuetify()
app.use(vuetify)
app.mount('#app')