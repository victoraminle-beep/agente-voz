// ============================================================
//  Datos reales tomados de seuat.mx (julio 2026).
//  Los campos marcados con [confirmar] no están publicados en el
//  sitio web — complétalos con la información real antes de usar
//  el agente en llamadas reales.
// ============================================================

module.exports = {
  nombreEscuela: "SEUAT — Sistema Educativo Universitario Azteca",
  nombreAgente: "Sofía", // nombre que usa el agente al presentarse

  // Datos generales, aplican a toda la escuela
  horarioAtencion: "[confirmar — ej. Lunes a viernes de 8am a 7pm, sábados de 8am a 4pm]",
  sedes: [
    "Plantel Tuxtla Gutiérrez — 2a. Av. Norte No. 741 entre 6a. y 7a. Oriente, Tuxtla Gutiérrez, Chiapas. Tel. 961 612 23 29 / 961 613 7926",
    "Plantel Tapachula — 5a. Calle Oriente No. 21 entre 1a. y 3a. Norte, Col. Centro, Tapachula, Chiapas. Tel. (962) 626 81 55 / (962) 118 19 19",
    "Plantel Yajalón — 3ra. Av. Sur Poniente No. 6, Barrio San José, Yajalón, Chiapas. Tel. (919) 674 18 00",
    "Plantel Reforma — Calle Oaxaca S/N esq. Calle Veracruz, Col. Lázaro Cárdenas Zona 10, Reforma, Chiapas. Tel. (917) 328 88 74 / (917) 105 82 80",
    "Plantel Tapilula — Carretera Federal Tapilula-Pichucalco Km. 1, Barrio Guadalupe, Tapilula, Chiapas. Tel. (919) 160 58 31 / (919) 685 43 62",
    "Plantel Campeche — Calle Kabah No. 27 entre Palenque y Labná, Col. Kalá I, San Francisco de Campeche, Campeche. Tel. (981) 827 73 20 / (981) 593 50 25",
    "Módulo Palenque — Carretera Palenque Zona Arqueológica Km 3.5, Palenque, Chiapas. Tel. (916) 188 34 00 / (916) 150 50 03",
    "Módulo Oaxaca — Calle Corregidora entre Calle Morelos y Camino Real, Sta. María Coyotepec, Oaxaca. Tel. (951) 672 26 11 / (951) 672 26 32",
    "Módulo Tehuantepec — Aquiles Serdán No. 10, Barrio Santa María, Tehuantepec, Oaxaca. Tel. (971) 688 58 81 / (971) 137 39 88",
  ],
  becas: "SEUAT promueve becas y descuentos por temporada [confirmar porcentajes y requisitos vigentes con un asesor antes de ofrecerlos por teléfono]",
  fechaLimite: "[confirmar — ej. inscripciones abiertas todo el año / fecha de próximo ciclo]",
  procesoInscripcion: "Se recomienda dejar sus datos (nombre y teléfono) para que un asesor educativo del plantel de su interés le contacte y confirme el proceso completo de inscripción, documentos y costos.",
  telefonoTransferencia: "800 890 84 03 (línea nacional) o 961 612 23 29 (Plantel Tuxtla Gutiérrez)",

  // Licenciaturas ofrecidas por SEUAT (IESSIC / IESA / IES Azteca), agrupadas
  // por área, tal como aparecen publicadas en seuat.mx/licenciaturas.
  // Precios y horarios de clase exactos: [confirmar], no están publicados.
  carreras: [
    {
      nombre: "Enfermería",
      duracion: "[confirmar duración exacta]",
      modalidad: "Escolarizado y Semiescolarizado, plan semestral o cuatrimestral, horarios flexibles",
      horarios: ["[confirmar — ej. matutino, vespertino, sabatino]"],
      precio: "[confirmar con un asesor]",
      beneficiosClave: ["Área de Salud", "Modalidad flexible para trabajar y estudiar"],
      planteles: ["Tuxtla Gutiérrez", "Tapachula", "Reforma"],
    },
    {
      nombre: "Optometría",
      duracion: "[confirmar duración exacta]",
      modalidad: "Escolarizado y Semiescolarizado, plan semestral o cuatrimestral, horarios flexibles",
      horarios: ["[confirmar]"],
      precio: "[confirmar con un asesor]",
      beneficiosClave: ["Área de Salud"],
      planteles: ["Tuxtla Gutiérrez"],
    },
    {
      nombre: "Trabajo Social",
      duracion: "[confirmar duración exacta]",
      modalidad: "Escolarizado y Semiescolarizado, plan semestral o cuatrimestral, horarios flexibles",
      horarios: ["[confirmar]"],
      precio: "[confirmar con un asesor]",
      beneficiosClave: ["Área de Salud"],
      planteles: ["Tuxtla Gutiérrez", "Tapachula", "Reforma", "Tapilula", "Campeche"],
    },
    {
      nombre: "Administración de Empresas",
      duracion: "[confirmar duración exacta]",
      modalidad: "Escolarizado y Semiescolarizado, plan semestral o cuatrimestral, horarios flexibles",
      horarios: ["[confirmar]"],
      precio: "[confirmar con un asesor]",
      beneficiosClave: ["Área Administrativa"],
      planteles: ["Tuxtla Gutiérrez", "Tapachula", "Tapilula", "Yajalón"],
    },
    {
      nombre: "Administración de Aduanas",
      duracion: "[confirmar duración exacta]",
      modalidad: "Escolarizado y Semiescolarizado, plan semestral o cuatrimestral, horarios flexibles",
      horarios: ["[confirmar]"],
      precio: "[confirmar con un asesor]",
      beneficiosClave: ["Área Administrativa"],
      planteles: ["Tapachula"],
    },
    {
      nombre: "Administración y Desarrollo Portuario",
      duracion: "[confirmar duración exacta]",
      modalidad: "Escolarizado y Semiescolarizado, plan semestral o cuatrimestral, horarios flexibles",
      horarios: ["[confirmar]"],
      precio: "[confirmar con un asesor]",
      beneficiosClave: ["Área Administrativa"],
      planteles: ["Tapachula", "Campeche"],
    },
    {
      nombre: "Contaduría Pública",
      duracion: "[confirmar duración exacta]",
      modalidad: "Escolarizado y Semiescolarizado, plan semestral o cuatrimestral, horarios flexibles",
      horarios: ["[confirmar]"],
      precio: "[confirmar con un asesor]",
      beneficiosClave: ["Área Administrativa"],
      planteles: ["Tuxtla Gutiérrez", "Tapachula", "Tapilula", "Yajalón"],
    },
    {
      nombre: "Derecho",
      duracion: "[confirmar duración exacta]",
      modalidad: "Escolarizado y Semiescolarizado, plan semestral o cuatrimestral, horarios flexibles",
      horarios: ["[confirmar]"],
      precio: "[confirmar con un asesor]",
      beneficiosClave: ["Área Administrativa"],
      planteles: ["Tuxtla Gutiérrez", "Tapachula", "Campeche"],
    },
    {
      nombre: "Turismo",
      duracion: "[confirmar duración exacta]",
      modalidad: "Escolarizado y Semiescolarizado, plan semestral o cuatrimestral, horarios flexibles",
      horarios: ["[confirmar]"],
      precio: "[confirmar con un asesor]",
      beneficiosClave: ["Área Administrativa"],
      planteles: ["Tuxtla Gutiérrez"],
    },
    {
      nombre: "Criminología y Criminalística",
      duracion: "[confirmar duración exacta]",
      modalidad: "Escolarizado y Semiescolarizado, plan semestral o cuatrimestral, horarios flexibles",
      horarios: ["[confirmar]"],
      precio: "[confirmar con un asesor]",
      beneficiosClave: ["Área Administrativa"],
      planteles: ["Tuxtla Gutiérrez"],
    },
    {
      nombre: "Pedagogía",
      duracion: "[confirmar duración exacta]",
      modalidad: "Escolarizado y Semiescolarizado, plan semestral o cuatrimestral, horarios flexibles",
      horarios: ["[confirmar]"],
      precio: "[confirmar con un asesor]",
      beneficiosClave: ["Área Administrativa"],
      planteles: ["Tuxtla Gutiérrez"],
    },
    {
      nombre: "Ingeniería Civil",
      duracion: "[confirmar duración exacta]",
      modalidad: "Escolarizado y Semiescolarizado, plan cuatrimestral, horarios flexibles",
      horarios: ["[confirmar]"],
      precio: "[confirmar con un asesor]",
      beneficiosClave: ["Área de Ingeniería"],
      planteles: ["Reforma", "Tapilula"],
    },
    {
      nombre: "Ingeniería en Seguridad Industrial",
      duracion: "[confirmar duración exacta]",
      modalidad: "Escolarizado y Semiescolarizado, plan cuatrimestral, horarios flexibles",
      horarios: ["[confirmar]"],
      precio: "[confirmar con un asesor]",
      beneficiosClave: ["Área de Ingeniería"],
      planteles: ["Reforma"],
    },
    {
      nombre: "Ingeniería en Producción Ganadera",
      duracion: "[confirmar duración exacta]",
      modalidad: "Escolarizado y Semiescolarizado, plan cuatrimestral, horarios flexibles",
      horarios: ["[confirmar]"],
      precio: "[confirmar con un asesor]",
      beneficiosClave: ["Área de Ingeniería"],
      planteles: ["Tapilula"],
    },
    {
      nombre: "Ingeniería en Sistemas Computacionales",
      duracion: "[confirmar duración exacta]",
      modalidad: "Escolarizado y Semiescolarizado, plan cuatrimestral, horarios flexibles",
      horarios: ["[confirmar]"],
      precio: "[confirmar con un asesor]",
      beneficiosClave: ["Área de Ingeniería"],
      planteles: ["Tuxtla Gutiérrez", "Tapachula", "Reforma", "Tapilula", "Yajalón", "Campeche"],
    },
    // SEUAT también ofrece T.S.U. en Imagenología, Secundaria, Preparatoria,
    // Especialidades, Maestrías y Doctorados. Si quieres que el agente
    // también hable de esos niveles, agrega un bloque más aquí siguiendo
    // el mismo formato.
  ],

  objecionesComunes: [
    { objecion: "Está muy caro", respuesta: "Menciona que SEUAT maneja becas y descuentos por temporada, y ofrece transferir con un asesor para ver el plan de pagos exacto — no inventes cifras de precio." },
    { objecion: "No tengo tiempo", respuesta: "Destaca que la modalidad Semiescolarizada existe justo para quienes trabajan, con horarios flexibles." },
    { objecion: "Lo voy a pensar", respuesta: "Ofrece que un asesor le contacte con toda la información por escrito para que lo revise con calma, sin presionar." },
    { objecion: "No sé qué carrera elegir", respuesta: "Pregunta sus intereses (salud, negocios, tecnología, etc.) y sugiere 2-3 opciones del área correspondiente entre las que ofrece SEUAT." },
  ],
};
