const { createApp } = Vue;
const { createVuetify } = Vuetify;

const vuetify = createVuetify();

const app = createApp({
  data() {
    return {
      headers : [
        { title: "Folio", key: "folio" },
        { title: "Razón social", key: "company_name" },
        { title: "Fecha", key: "date" },
        { title: "RFC", key: "rfc" },
        { title: "Telefono", key: "phone" },
        { title: "PDF", key: "pdf" },
      ],
      items : [],
      headersInstruments : [
        { title: "Marca", key: "brand" },
        { title: "Modelo", key: "model" },
        { title: "Número de Serie", key: "serial_number" },
        { title: "Tipo de Instrumento", key: "type_instrument" },
        { title: "Alcance Máximo", key: "maximum_range" },
        { title: "División Mínima", key: "minimum_division" },
        { title: "Clase de Exactitud", key: "accuracy_class" },
        { title: "Eliminar", key: "delete" },
      ],
      search: '',
      dialogNewApplication : false,
      application: {
        folio: '',
        company_name: '',
        date: '',
        rfc: '',
        business_line: '',
        company_address: '',
        company_zip_code: '',
        company_municipality: '',
        company_state: '',
        phone: '',
        email: '',
        type_inspection: '',
        comments: '',
        instruments: [], 
      },
      application_clean: {
        folio: '',
        company_name: '',
        date: '',
        rfc: '',
        business_line: '',
        company_address: '',
        company_zip_code: '',
        company_municipality: '',
        company_state: '',
        phone: '',
        email: '',
        type_inspection: '',
        comments: '',
        instruments: [], 
      },
      instruments_application: {
          brand: '',
          model: '',
          serial_number: '',
          type_instrument: '',
          maximum_range: '',
          minimum_division: '',
          accuracy_class: '',
      },
      instruments_application_clean: {
          brand: '',
          model: '',
          serial_number: '',
          type_instrument: '',
          maximum_range: '',
          minimum_division: '',
          accuracy_class: '',
      },
      newInstrument: {
        marca: "",
        modelo: "",
        numeroSerie: "",
        tipoInstrumento: "",
        alcanceMaximo: "",
        divisionMinima: "",
        claseExactitud: "",
      },
      loading: false,
    };
  },
  mounted() {
    this.getApllications();
  },
  methods: {
    openNewApplication() {
      this.dialogNewApplication = true;
      this.cleanApplication();
      this.cleanInstrument();
    },
    cleanInstrument(){
      this.instruments_application = Object.assign(this.instruments_application, this.instruments_application_clean);
    },
    cleanApplication(){
      this.application =  Object.assign(this.application, this.application_clean);
      this.application.instruments = [];
    },
    getApllications() {
      axios.get("https://api.control010.com/api/applications")
      .then(response => {
        this.items = response.data.data;
      })
      .catch(error => {
        console.error("Error en la petición:", error);
      });
    },
    addInstrument() {
      if (this.instruments_application.brand == ''){
          this.error("El campo 'Marca' es obligatorio.");
          return;
      }
      if (this.instruments_application.model == ''){
          this.error("El campo 'Modelo' es obligatorio.");
          return;
      }
      if (this.instruments_application.serial_number == ''){
          this.error("El campo 'Número de Serie' es obligatorio.");
          return;
      }
      if (this.instruments_application.type_instrument == ''){
          this.error("El campo 'Tipo de Instrumento' es obligatorio.");
          return;
      }
      if (this.instruments_application.maximum_range == ''){
          this.error("El campo 'Alcance Máximo' es obligatorio.");
          return;
      }
      if (this.instruments_application.minimum_division == ''){
          this.error("El campo 'División Mínima' es obligatorio.");
          return;
      }
      if (this.instruments_application.accuracy_class == ''){
          this.error("El campo 'Clase de Exactitud ' es obligatorio.");
          return;
      }
      this.application.instruments.push({...this.instruments_application, id: Date.now()});
      this.cleanInstrument();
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
    success(message){
      Swal.fire({
        title: "¡Excelente!",
        text: message,
        icon: "success",
        confirmButtonColor: "#3085d6",
        confirmButtonText: "Aceptar",
        didRender: () => {
          Swal.getConfirmButton().style.color = "#fff";
        }
      });
    },
    removeInstrument(id) {
      let index = this.application.instruments.findIndex(i => i.id == id);
      this.application.instruments.splice(index, 1);
    },
    async GeneratePDF() {
      try {
        this.loading = true;
        const response = await axios.post("https://api.control010.com/api/applications", this.application);
        this.success(response.data.message);
        window.open(`https://api.control010.com/api/applications/${response.data.application_id}/pdf`, "_blank");
        this.dialogNewApplication = false;
        this.cleanApplication();
        this.cleanInstrument();
        this.getApllications();
        this.loading = false;
      } catch (error) {
        if (error.response) {
          const errors = error.response.data.message;
            this.error(errors);
            this.loading = false;

            return;
        }
      }
    },
  },
});

app.use(vuetify).mount("#app");
