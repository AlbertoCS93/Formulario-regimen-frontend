<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Solicitud</title>
  <link href="https://fonts.googleapis.com/css?family=Roboto:100,300,400,500,700,900" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/@mdi/font/css/materialdesignicons.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/vuetify@3.7.3/dist/vuetify-labs.css" rel="stylesheet">
</head>
<body>
    <div id="app">
        <v-app id="inspire" style="background-color: #ffffff;">
            <v-app-bar title="SOLICITUD" style="z-index: 10;">
                <v-btn
                    prepend-icon="mdi-home"
                    text="HOME"
                    slim
                    href="../home/home.php"
                ></v-btn>
            </v-app-bar>
            <v-main>
                <v-container>
                    <v-row>
                        <v-col cols="12">
                            <v-btn 
                                color="success" 
                                prepend-icon="mdi-plus"
                                @click="openNewApplication"
                            >
                                <span v-text="'Nueva solicitud'"></span>
                            </v-btn>
                        </v-col>
                        <v-col cols="12">
                            <v-row>
                                <v-spacer></v-spacer>
                                <v-text-field
                                    v-model="search"
                                    label="Buscar"
                                    prepend-icon="mdi-magnify"
                                    variant="outlined"
                                    clearable
                                    class="mb-4"
                                    density="compact"
                                ></v-text-field>
                            </v-row>
                        </v-col>
                        <v-col cols="12">
                            <v-data-table 
                                :headers="headers"
                                :items="items"
                                :search="search"
                            >
                            <template #item.pdf="{ item }">
                                <a :href="'https://api.control010.com/api/applications/'+item.id+'/pdf'" target="_blank">
                                    <v-icon color="success">
                                        mdi-file-document
                                    </v-icon>
                                </a>
                            </template>
                            </v-data-table>
                        </v-col>
                    </v-row>
                </v-container>
                <v-dialog
                    v-model="dialogNewApplication"
                    max-width="1200"
                    :style="{ zIndex: 100 }"
                >
                    <v-card>
                        <v-card-title>
                            <v-row class="align-center" no-gutters>
                                <v-col cols="2">
                                    <v-img
                                    src="../files/ema.jpeg"
                                    cover
                                    />
                                </v-col>
                                <v-col cols="6"class="d-flex align-center justify-center">
                                    <span
                                        class="text-black text-center"
                                        style="font-size: clamp(0.4rem, 1.2vw, 1.5rem); line-height: 1.2;"
                                    >
                                        SOLICITUD DE INSPECCIÓN DE BÁSCULAS DE <br>
                                        BAJO, MEDIANO Y ALTO ALCANCE.
                                    </span>
                                </v-col>
                                <v-col cols="2">
                                    <v-img
                                    src="../files/prexi.jpeg"
                                    cover
                                    />
                                </v-col>
                                <v-col cols="2" class="d-flex align-center justify-center">
                                <span
                                    class="text-grey text-center"
                                    style="font-size: clamp(0.3rem, 1vw, 0.8rem); line-height: 1.1;"
                                >
                                    Codigo:<br>
                                    F-UI-01<br>
                                    Rev. 02<br>
                                    Fecha: sept. 2023
                                </span>
                                </v-col>
                            </v-row>
                        </v-card-title>
                        <v-card-text class="pa-6">
                            <v-row dense>
                                <v-spacer></v-spacer>
                                <v-col cols="12" md="6">
                                    <v-text-field
                                        v-model="application.folio"
                                        label="Folio"
                                        variant="underlined"
                                        density="compact"
                                    />
                                </v-col>
                            </v-row>
                            <v-row dense>
                                <v-col cols="12" md="6">
                                    <v-text-field
                                    v-model="application.company_name"
                                    label="Nombre/Razón Social"
                                    variant="underlined"
                                    density="compact"
                                    />
                                </v-col>
                                <v-col cols="12" md="6">
                                    <v-text-field
                                    v-model="application.date"
                                    label="Fecha"
                                    type="date"
                                    variant="underlined"
                                    density="compact"
                                    />
                                </v-col>
                                <v-col cols="12" md="6">
                                    <v-text-field
                                    v-model="application.rfc"
                                    label="R.F.C."
                                    variant="underlined"
                                    density="compact"
                                    />
                                </v-col>
                                <v-col cols="12" md="6">
                                    <v-text-field
                                    v-model="application.business_line"
                                    label="Giro"
                                    variant="underlined"
                                    density="compact"
                                    />
                                </v-col>
                                <v-col cols="12" md="8">
                                    <v-text-field
                                    v-model="application.company_address"
                                    label="Domicilio"
                                    variant="underlined"
                                    density="compact"
                                    />
                                </v-col>
                                <v-col cols="12" md="4">
                                    <v-text-field
                                    v-model="application.company_zip_code"
                                    label="C.P."
                                    variant="underlined"
                                    density="compact"
                                    />
                                </v-col>
                                <v-col cols="12" md="3">
                                    <v-text-field
                                    v-model="application.company_municipality"
                                    label="Municipio."
                                    variant="underlined"
                                    density="compact"
                                    />
                                </v-col>
                                <v-col cols="12" md="3">
                                    <v-text-field
                                    v-model="application.company_state"
                                    label="Estado."
                                    variant="underlined"
                                    density="compact"
                                    />
                                </v-col>
                                <v-col cols="12" md="3">
                                    <v-text-field
                                    type="number"
                                    v-model="application.phone"
                                    label="Teléfono"
                                    variant="underlined"
                                    density="compact"
                                    />
                                </v-col>
                                <v-col cols="12" md="3">
                                    <v-text-field
                                    v-model="application.email"
                                    type="email"
                                    label="Correo Elec."
                                    variant="underlined"
                                    density="compact"
                                    />
                                </v-col>
                                <v-col cols="12" md="2" class="d-flex align-center justify-center">
                                    <p v-text="'Tipo de Inspección:'"></p>
                                </v-col>
                                <v-col cols="12" md="2">
                                    <p v-text="'Inicial'" style="text-align: center;"></p>
                                    <v-radio-group v-model="application.type_inspection" inline>
                                        <v-radio label="INICIAL" value="inicial" />
                                    </v-radio-group>
                                </v-col>
                                <v-col cols="12" md="3">
                                    <p v-text="'Periodica'" style="text-align: center;"></p>
                                    <v-radio-group v-model="application.type_inspection" inline>
                                        <v-row>
                                            <v-col cols="auto">
                                                <v-radio label="1er Sem" value="semestre1" />
                                            </v-col>
                                            <v-col cols="auto">
                                                <v-radio label="2do Sem" value="semestre2" />
                                            </v-col>
                                        </v-row>
                                    </v-radio-group>
                                </v-col>
                                <v-col cols="12" md="2">
                                    <p v-text="'Extraordinaria'" style="text-align: center;"></p>
                                    <v-radio-group v-model="application.type_inspection" inline>
                                        <v-radio label="Extraordinaria" value="extraordinaria" />
                                    </v-radio-group>
                                </v-col>
                                <v-col cols="12" class="py-2 px-3 rounded text-center" style="background:#15803d; color:white;">
                                    <strong>DATOS DE LOS INSTRUMENTOS PARA PESAR DE FUNCIONAMIENTO NO AUTOMÁTICO</strong>
                                </v-col>
                                <v-col cols="12">
                                    <v-card variant="outlined" class="mb-4">
                                        <v-card-title class="text-subtitle-1">
                                            Agregar Instrumento
                                        </v-card-title>
                                        <v-card-text>
                                            <v-row dense>
                                                <v-col cols="12" md="3">
                                                    <v-text-field v-model="instruments_application.brand" label="Marca" density="compact" />
                                                </v-col>
                                                <v-col cols="12" md="3">
                                                    <v-text-field v-model="instruments_application.model" label="Modelo" density="compact" />
                                                </v-col>
                                                <v-col cols="12" md="3">
                                                    <v-text-field v-model="instruments_application.serial_number" label="Número de Serie" density="compact" />
                                                </v-col>
                                                <v-col cols="12" md="3">
                                                    <v-text-field v-model="instruments_application.type_instrument" label="Tipo de Instrumento" density="compact" />
                                                </v-col>
                                                <v-col cols="12" md="4">
                                                    <v-text-field v-model="instruments_application.maximum_range" label="Alcance Máximo" density="compact" />
                                                </v-col>
                                                <v-col cols="12" md="4">
                                                    <v-text-field v-model="instruments_application.minimum_division" label="División Mínima" density="compact" />
                                                </v-col>
                                                <v-col cols="12" md="4">
                                                    <v-text-field v-model="instruments_application.accuracy_class" label="Clase de Exactitud" density="compact" />
                                                </v-col>
                                                <v-col cols="12">
                                                    <v-btn block color="green-darken-3" class="mt-2" @click="addInstrument">
                                                        <v-icon start>mdi-plus</v-icon> Agregar Instrumento
                                                    </v-btn>
                                                </v-col>
                                                <v-col cols="12">
                                                    <v-data-table 
                                                        :headers="headersInstruments"
                                                        :items="application.instruments"
                                                    >
                                                        <template #item.delete="{ item }">
                                                            <v-btn icon color="red" @click="removeInstrument(item.id)">
                                                                <v-icon>mdi-delete</v-icon>
                                                            </v-btn>
                                                        </template>
                                                    </v-data-table>
                                                </v-col>
                                            </v-row>
                                        </v-card-text>
                                    </v-card>
                                </v-col>
                                <v-col cols="12">
                                    <v-textarea
                                    class="mt-4"
                                    v-model="application.comments"
                                    label="Comentarios"
                                    rows="4"
                                    />
                                </v-col>
                                <v-col cols="12" class="text-center pt-6">
                                    <v-btn color="green-darken-3" size="large" :loading="loading" @click="GeneratePDF">
                                        <v-icon start>mdi-file-document</v-icon> Generar PDF
                                    </v-btn>
                                </v-col>
                            </v-row>
                        </v-card-text>
                    </v-card>
                </v-dialog>
            </v-main>
        </v-app>
    </div>
    <script src="https://cdn.jsdelivr.net/npm/vue@3.4.27/dist/vue.global.prod.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/vuetify@3.7.3/dist/vuetify-labs.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
    <script src="../login/access.js"></script>
    <script src="application.js?v=3"></script>
</body>
</html>
