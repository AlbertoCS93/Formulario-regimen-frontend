const { createApp } = Vue;
const { createVuetify } = Vuetify;

const vuetify = createVuetify();

const app = createApp({
  data() {
    return {
      selected: [],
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
        user_instrument: '',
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
        user_instrument: '',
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
      token: localStorage.getItem("token") || null,
      edit: false,
      loadingAdd: false,
      per_page: 10,
      total: 0,
      loadingTable: false,
    };
  },
  mounted() {
    this.getApllications();
  },
  methods: {
    openNewApplication(action) {
      this.dialogNewApplication = true;
      this.cleanApplication();
      this.cleanInstrument();
      if (action == 'edit') {
        this.edit = true;
        this.application = {...this.selected[0], instruments: [...this.selected[0].application_instruments]};
        console.log(this.selected[0]);
        
      } else {
        this.edit = false;
        this.selected = [];
      }
    },
    cleanInstrument(){
      this.instruments_application = Object.assign(this.instruments_application, this.instruments_application_clean);
    },
    cleanApplication(){
      this.application =  Object.assign(this.application, this.application_clean);
      this.application.instruments = [];
    },
    getApllications({ page = 1, itemsPerPage = 10 } = {}) {
      // // axios.get("https://api.control010.com/api/applications")
      this.loadingTable = true
      axios.get("applications",{
        headers: {
          Authorization: `Bearer ${this.token}`
        },
        params: {
          page,
          per_page: itemsPerPage,
          search: this.search ?? ''
        }
      })
      .then(response => {
        this.total = response.data.data.total;
        this.items = response.data.data.data;
        this.loadingTable = false;
      })
      .catch(error => {
        console.error("Error en la petición:", error);
        this.loadingTable = false;
      })
      .finally(() => {
        this.loadingTable = false
      });
    },
    getInstruments() {
      // // axios.get("https://api.control010.com/api/applications")
      axios.get(`applications_instrument/${this.application.id}`,{
        headers: {
          Authorization: `Bearer ${this.token}`
        }
      })
      .then(response => {
        if(!response.data.success){
            this.error(response.data.message);
            return;
        }
        this.application.instruments = [];
        this.application.instruments = response.data.data;
      })
      .catch(error => {
         if(!response.data.success){
            this.error(response.data.message);
            return;
        }
        console.error("Error en la petición:", error);
      });
    },
    async addInstrument() {
      this.loadingAdd = true;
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
      if (this.edit){
        const response = await axios.post(`applications_instrument`, {...this.instruments_application, application_id: this.application.id}, {
          headers: {
            Authorization: `Bearer ${this.token}`
          }
        });
        if(!response.data.success){
            this.error(response.data.message);
            this.loadingAdd = false;
            return;
        }
        this.getInstruments();
      }else{
        this.application.instruments.push({...this.instruments_application, id: Date.now()});
      }
      this.cleanInstrument();
      this.loadingAdd = false;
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
    async removeInstrument(id) {
      if (this.edit){
        const response = await axios.post(`applications_instrument/${id}`, {_method: "DELETE"}, {
          headers: {
            Authorization: `Bearer ${this.token}`
          }
        });
        if(!response.data.success){
            this.error(response.data.message);
            return;
        }
        this.getInstruments();
      }else{
        let index = this.application.instruments.findIndex(i => i.id == id);
        this.application.instruments.splice(index, 1);
      }
    },
     validation() {
      if (this.application.folio == '') return "El campo 'Folio' es obligatorio.";
      if (this.application.company_name == '') return "El campo 'Razón Social' es obligatorio.";
      if (this.application.date == '') return "El campo 'Fecha' es obligatorio.";
      if (this.application.rfc == '') return "El campo 'RFC' es obligatorio.";
      if (this.application.business_line == '') return "El campo 'Giro' es obligatorio.";
      if (this.application.company_address == '') return "El campo 'Domicilio' es obligatorio.";
      if (this.application.company_zip_code == '') return "El campo 'Código Postal' es obligatorio.";
      if (this.application.company_municipality == '') return "El campo 'Municipio' es obligatorio.";
      if (this.application.company_state == '') return "El campo 'Estado' es obligatorio.";
      if (this.application.phone == '') return "El campo 'Teléfono' es obligatorio.";
      if (this.application.email == '') return "El campo 'Correo Electrónico' es obligatorio.";
      if (this.application.type_inspection == '') return "El campo 'Tipo de Inspección' es obligatorio.";
      if (this.application.instruments.length == 0) return "Es necesario agregar los instrumentos.";
      
      for (let i = 0; i < this.application.instruments.length; i++) {
        const instrument = this.application.instruments[i];
        if (instrument.brand == '') return `El campo 'Marca' del instrumento ${i+1} es obligatorio.`;
        if (instrument.model == '') return `El campo 'Modelo' del instrumento ${i+1} es obligatorio.`;
        if (instrument.serial_number == '') return `El campo 'Número de Serie' del instrumento ${i+1} es obligatorio.`;
        if (instrument.type_instrument == '') return `El campo 'Tipo' del instrumento ${i+1} es obligatorio.`;
        if (instrument.maximum_range == '') return `El campo 'Alcance Máximo' del instrumento ${i+1} es obligatorio.`;
        if (instrument.minimum_division == '') return `El campo 'División Mínima' del instrumento ${i+1} es obligatorio.`;
        if (instrument.accuracy_class == '') return `El campo 'Clase de Exactitud' del instrumento ${i+1} es obligatorio.`;
      }
      
      return 1;

    },
    async GeneratePDF() {
      try {
        this.loading = true;

        const validation = this.validation();
        if (validation != 1) {
          this.error(validation);
          this.loading = false;
          return;
        }
        let message = '';
        let application_id = '';
        if (this.edit) {
          const response = await axios.put(`applications/${this.application.id}`, this.application, {
            headers: {
              Authorization: `Bearer ${this.token}`
            }
          });
          message = response.data.message;
          application_id = this.application.id;
        } else {
          const response = await axios.post("applications", this.application, {
            headers: {
              Authorization: `Bearer ${this.token}`
            }
          });
          message = response.data.message;
          application_id = response.data.application_id;

        }
        // this.success(response.data.message);
        // await this.descargarPdf(response.data.application_id);
        this.success(message);
        await this.descargarPdf(application_id);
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
    async descargarPdf(id) {
      // try {
      //   const res = await fetch(
      //     `https://api.control010.com/api/applications/${id}/pdf`,
      //     {
      //       headers: {
      //         Authorization: `Bearer ${this.token}`,
      //         Accept: 'application/pdf'
      //       }
      //     }
      //   );

      //   if (!res.ok) {
      //     throw new Error('Error al descargar el PDF');
      //   }

      //   const blob = await res.blob();
      //   const url = window.URL.createObjectURL(blob);

      //   window.open(url);

      // } catch (error) {
      //   console.error(error);
      // }
       try {
        const response = await axios.get(`applications/${id}/pdf`, {
          responseType: 'blob', // 🔥 MUY IMPORTANTE
          headers: {
            Authorization: `Bearer ${this.token}`,
            Accept: 'application/pdf'
          }
        });

        const blob = new Blob([response.data], { type: 'application/pdf' });
        const url = window.URL.createObjectURL(blob);

        window.open(url);

      } catch (error) {
        console.error('Error al descargar el PDF:', error);
      }
    }
  },
});

app.use(vuetify).mount("#app");
