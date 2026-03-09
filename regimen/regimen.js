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
        { title: "Prototipo", key: "model_prototype" },
        { title: "Tipo", key: "type_instrument" },
        { title: "Alcance Máximo", key: "maximum_range" },
        { title: "División Mínima", key: "minimum_division" },
        { title: "Clase de Exactitud", key: "accuracy_class" },
        { title: "UIA", key: "uia" },
        { title: "Holograma", key: "hologram" },
        { title: "Eliminar", key: "delete" },
      ],
      search: '',
      dialogNewRegimen : false,
      regimen: {
        application: '',
        application_date: '',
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
        latitude: '',
        longitude: '',
        time_start: '',
        time_end: '',
        transport_unit: '',
        placa: '',
        meets_standards: true,
        instruments: [], 
        equipment: [],
        identificacion: '',
        calibracion: '',
        inspector: '',
      },
      regimen_clean: {
        application: '',
        application_date: '',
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
        latitude: '',
        longitude: '',
        time_start: '',
        time_end: '',
        transport_unit: '',
        placa: '',
        meets_standards: true,
        instruments: [], 
        equipment: [],
        identificacion: '',
        calibracion: '',
        inspector: '',
      },
      instruments_regimen: {
          brand: '',
          model: '',
          serial_number: '',
          model_prototype: '',
          type_instrument: '',
          maximum_range: '',
          minimum_division: '',
          accuracy_class: '',
          uia: '',
          hologram: '',
      },
      instruments_regimen_clean: {
          brand: '',
          model: '',
          serial_number: '',
          model_prototype: '',
          type_instrument: '',
          maximum_range: '',
          minimum_division: '',
          accuracy_class: '',
          uia: '',
          hologram: '',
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
      loadingSearch: false,
      token: localStorage.getItem("token") || null,
      headers_equipment: [
        { title: 'Num. Equipo', key: 'numero_equipo', align: 'center' },
        { title: 'Periodo', key: 'periodo', align: 'center' },
      ],
      equipment: [],
      periodos: [
        {'value': 'I', 'text': 'Inicial(I)'},
        {'value': 'P', 'text': 'Periodica(P)'},
        {'value': 'E', 'text': 'Extraordinaria(E)'},
        {'value': 'S1', 'text': '1er Semestre(S1)'},
        {'value': 'S1P', 'text': '1er Semestre Periodica(S1P)'},
        {'value': 'S1E', 'text': '1er Semestre Extraordinaria(S1E)'},
        {'value': 'S2', 'text': '2do Semestre(S2)'},
        {'value': 'S2P', 'text': '2do Semestre Periodica(S2P)'},
        {'value': 'S2E', 'text': '2do Semestre Extraordinaria(S2E)'},
      ],
      identificacion: {
        uno: '',
        dos: '',
        tres: '',
        cuatro: '',
        cinco: '',
      },
      calibracion: {
        uno: '',
        dos: '',
        tres: '',
        cuatro: '',
        cinco: '',
      }
    };
  },
  mounted() {
    this.getRegimen();
  },
  methods: {
    // async getApplication() {
    //   if(this.regimen.application != ''){
    //     try {
    //       this.loadingSearch = true;
    //       const res = await fetch('https://api.control010.com/api/applications/' + this.regimen.application,
    //         {
    //           method: 'GET',
    //           headers: {
    //             'Authorization': `Bearer ${this.token}`,
    //             'Content-Type': 'application/json',
    //             'Accept': 'application/json'
    //           }
    //         }
    //       );
    //         if (!res.ok) throw new Error('Error en la respuesta');
    //         const data = await res.json();
    //         this.regimen = {...this.regimen,
    //           application_date: data.data.date,
    //           company_name: data.data.company_name,
    //           date: data.data.date,
    //           rfc: data.data.rfc,
    //           business_line: data.data.business_line,
    //           company_address: data.data.company_address,
    //           company_zip_code: data.data.company_zip_code,
    //           company_municipality: data.data.company_municipality,
    //           company_state: data.data.company_state,
    //           phone: data.data.phone,
    //           email: data.data.email,
    //         };
    //         this.regimen.instruments = data.data.application_instruments.map(item => ({
    //           ...item,
    //           model_prototype: '',
    //           uia: '',
    //           hologram: ''
    //         }));
    //         this.loadingSearch = false;
    //     } catch (err) {
    //         console.error(err);
    //     }
    //   }
    // },
    async getApplication() {

      if (this.regimen.application !== '') {

        try {
          this.loadingSearch = true;

          const response = await axios.get(`applications/${this.regimen.application}`,
            {
              headers: {
                Authorization: `Bearer ${this.token}`,
                Accept: 'application/json'
              }
            }
          );

          const data = response.data;

          if (!data.success) {
            throw new Error(data.message || 'Error en la respuesta');
          }

          const application = data.data;

          this.regimen = {
            ...this.regimen,
            application_date: application.date,
            company_name: application.company_name,
            date: application.date,
            rfc: application.rfc,
            business_line: application.business_line,
            company_address: application.company_address,
            company_zip_code: application.company_zip_code,
            company_municipality: application.company_municipality,
            company_state: application.company_state,
            phone: application.phone,
            email: application.email,
          };

          this.regimen.instruments = application.application_instruments.map(item => ({
            ...item,
            model_prototype: '',
            uia: '',
            hologram: ''
          }));
         
          for (let i = 0; i < this.regimen.instruments.length; i++) {
            this.regimen.equipment.push({numero_equipo: i+1, periodo: ''});
          }

        } catch (error) {

          console.error('Error al obtener la solicitud:', error);

          // 🔥 opcional: si es 401
          if (error.response && error.response.status === 401) {
            console.log('Token expirado');
            // aquí puedes redirigir a login
          }

        } finally {
          this.loadingSearch = false;
        }

      }
    },
    openNewRegimen() {
      this.dialogNewRegimen = true;
      this.cleanRegimen();
      this.cleanInstrument();
      this.regimen.equipment = [];
    },
    cleanInstrument(){
      this.instruments_regimen = Object.assign(this.instruments_regimen, this.instruments_regimen_clean);
    },
    cleanRegimen(){
      this.regimen =  Object.assign(this.regimen, this.regimen_clean);
      this.regimen.instruments = [];
    },
    getRegimen() {
      // axios.get("https://api.control010.com/api/regimens",{
      axios.get("regimens",{
        headers: {
          Authorization: `Bearer ${this.token}`
        }
      })
      .then(response => {
        this.items = response.data.data;
      })
      .catch(error => {
        console.error("Error en la petición:", error);
      });
    },
    addInstrument() {
      if (this.instruments_regimen.brand == ''){
          this.error("El campo 'Marca' es obligatorio.");
          return;
      }
      if (this.instruments_regimen.model == ''){
          this.error("El campo 'Modelo' es obligatorio.");
          return;
      }
      if (this.instruments_regimen.serial_number == ''){
          this.error("El campo 'Número de Serie' es obligatorio.");
          return;
      }
      if (this.instruments_regimen.model_prototype == ''){
          this.error("El campo 'Modelo prototipo' es obligatorio.");
          return;
      }
      if (this.instruments_regimen.type_instrument == ''){
          this.error("El campo 'Tipo' es obligatorio.");
          return;
      }
      if (this.instruments_regimen.maximum_range == ''){
          this.error("El campo 'Alcance Máximo' es obligatorio.");
          return;
      }
      if (this.instruments_regimen.minimum_division == ''){
          this.error("El campo 'División Mínima' es obligatorio.");
          return;
      }
      if (this.instruments_regimen.accuracy_class == ''){
          this.error("El campo 'Clase de Exactitud' es obligatorio.");
          return;
      }
      if (this.instruments_regimen.uia == ''){
          this.error("El campo 'UIA' es obligatorio.");
          return;
      }
      if (this.instruments_regimen.hologram == ''){
          this.error("El campo 'Holograma' es obligatorio.");
          return;
      }
      this.regimen.instruments.push({...this.instruments_regimen, id: Date.now()});
      const index = this.regimen.instruments.length;
      this.regimen.equipment.push({numero_equipo: index, periodo: ''});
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
      let index = this.regimen.instruments.findIndex(i => i.id == id);
      this.regimen.instruments.splice(index, 1);
      this.regimen.equipment.splice(index, 1);
      this.reindexEquipment();
    },
    reindexEquipment() {
      this.regimen.equipment.forEach((item, i) => {
        item.numero_equipo = i+1;
      });
    },
    validation() {
      if (this.regimen.application == '') return "El campo 'Solicitud' es obligatorio.";
      if (this.regimen.folio == '') return "El campo 'Folio' es obligatorio.";
      if(this.regimen.date == '') return "El campo 'Fecha' es obligatorio.";
      if (this.regimen.company_name == '') return "El campo 'Razón Social' es obligatorio.";
      if (this.regimen.rfc == '') return "El campo 'RFC' es obligatorio.";
      if (this.regimen.business_line == '') return "El campo 'Giro' es obligatorio.";
      if (this.regimen.company_address == '') return "El campo 'Domicilio' es obligatorio.";
      if (this.regimen.company_zip_code == '') return "El campo 'Código Postal' es obligatorio.";
      if (this.regimen.company_municipality == '') return "El campo 'Municipio' es obligatorio.";
      if (this.regimen.company_state == '') return "El campo 'Estado' es obligatorio.";
      if (this.regimen.phone == '') return "El campo 'Teléfono' es obligatorio.";
      if (this.regimen.email == '') return "El campo 'Correo Electrónico' es obligatorio.";
      if (this.regimen.latitude == '') return "El campo 'Latitud' es obligatorio.";
      if (this.regimen.longitude == '') return "El campo 'Longitud' es obligatorio.";
      // if (this.regimen.application_date == '') return "El campo 'Fecha de Solicitud' es obligatorio.";
      if (this.regimen.time_start == '') return "El campo 'Hora Inicio' es obligatorio.";
      if (this.regimen.time_end == '') return "El campo 'Hora Término' es obligatorio.";
      if (this.regimen.transport_unit == '') return "El campo 'Unidad de Transporte' es obligatorio.";
      if (this.regimen.placa == '') return "El campo 'Placas' es obligatorio.";
      if (this.regimen.instruments.length == 0) return "Agrega al menos un instrumento.";
      for (let i = 0; i < this.regimen.instruments.length; i++) {
        const instrument = this.regimen.instruments[i];
        if (instrument.brand == '') return `El campo 'Marca' del instrumento ${i+1} es obligatorio.`;
        if (instrument.model == '') return `El campo 'Modelo' del instrumento ${i+1} es obligatorio.`;
        if (instrument.serial_number == '') return `El campo 'Número de Serie' del instrumento ${i+1} es obligatorio.`;
        if (instrument.model_prototype == '') return `El campo 'Modelo Prototipo' del instrumento ${i+1} es obligatorio.`;
        if (instrument.type_instrument == '') return `El campo 'Tipo' del instrumento ${i+1} es obligatorio.`;
        if (instrument.maximum_range == '') return `El campo 'Alcance Máximo' del instrumento ${i+1} es obligatorio.`;
        if (instrument.minimum_division == '') return `El campo 'División Mínima' del instrumento ${i+1} es obligatorio.`;
        if (instrument.accuracy_class == '') return `El campo 'Clase de Exactitud' del instrumento ${i+1} es obligatorio.`;
        if (instrument.uia == '') return `El campo 'UIA' del instrumento ${i+1} es obligatorio.`;
        if (instrument.hologram == '') return `El campo 'Holograma' del instrumento ${i+1} es obligatorio.`;
      }
      if (this.regimen.equipment.length == 0) return "Es necesario agregar los periodos.";
      for (let i = 0; i < this.regimen.equipment.length; i++) {
        const equipment = this.regimen.equipment[i];
        if (equipment.periodo == '') return `El campo 'Periodo' del equipo ${i+1} es obligatorio.`;
      }
      return 1;

    },
    async GeneratePDF() {
      try {
        this.loading = true;
        // const response = await axios.post("https://api.control010.com/api/regimens", this.regimen, {

        const validation = this.validation();
        if (validation != 1) {
          this.error(validation);
          this.loading = false;
          return;
        }

        this.regimen.identificacion = Object.values(this.identificacion).join(',');
        this.regimen.calibracion = Object.values(this.calibracion).join(',');

        const response = await axios.post("regimens", this.regimen, {
          headers: {
            Authorization: `Bearer ${this.token}`
          }
        });
        this.success(response.data.message);
        await this.descargarPdf(response.data.regimen_id);
        this.dialogNewRegimen = false;
        this.cleanRegimen();
        this.cleanInstrument();
        this.getRegimen();
        this.loading = false;
      } catch (error) {
        if (error.response) {
          // const errors = error.response.data.message;
          this.error(error.response.data.message);
          this.loading = false;
          return;
        }
      }
    },
     async descargarPdf(id) {
      // try {
      //   const res = await fetch(
      //     `regimens/${id}/pdf`,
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
        const response = await axios.get(`regimens/${id}/pdf`, {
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
