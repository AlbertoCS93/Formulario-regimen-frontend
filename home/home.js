const { createApp, ref } = Vue
const { createVuetify } = Vuetify

const app = createApp({
  data() {
    return {
      selectedOption: null,

      // Datos Solicitud
      solicitud: {
        nombre: "",
        apellido: "",
        email: "",
        telefono: "",
        tipoSolicitud: "",
        descripcion: "",
      },

      // Datos Régimen
      regimen: {
        numeroIdentificacion: "",
        tipoRegimen: "",
        fechaInicio: "",
        observaciones: "",
        documentos: "",
      }
    }
  },
  methods: {
    submitSolicitud() {
      alert("Solicitud enviada correctamente ✅")
      console.log("Datos solicitud:", this.solicitud)
    },
    submitRegimen() {
      alert("Régimen registrado correctamente ✅")
      console.log("Datos régimen:", this.regimen)
    }
  },
})
const vuetify = createVuetify()
app.use(vuetify)
app.mount('#app')
