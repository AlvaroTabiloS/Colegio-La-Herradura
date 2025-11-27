export interface EnrollmentData {
  id: string;
  submittedAt: string;
  
  // 1. Datos del Alumno
  curso: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  nombres: string;
  rut: string;
  nacionalidad: string;
  fechaNacimiento: string;
  lugarNacimiento: string; // ciudad/comuna
  edad: string;
  domicilio: string;
  sector: string;
  prevision: string; // Fonasa/Isapre
  etnia: string;
  celularEmergencia: string;
  cultoReligioso: string;

  // 2. Antecedentes Padre
  padreNombre: string;
  padreRut: string;
  padreNacionalidad: string;
  padreFechaNacimiento: string;
  padreEdad: string;
  padreNivelEducacional: string;
  padreEmail: string;
  padreDomicilio: string;
  padreSector: string;
  padreCelular: string;
  padreOcupacion: string;

  // 3. Antecedentes Madre
  madreNombre: string;
  madreRut: string;
  madreNacionalidad: string;
  madreFechaNacimiento: string;
  madreEdad: string;
  madreNivelEducacional: string;
  madreEmail: string;
  madreDomicilio: string;
  madreSector: string;
  madreCelular: string;
  madreOcupacion: string;

  // 4. Antecedentes Sociales/Familiares
  viveCon: string;
  tipoVivienda: string; // solido, ligero
  tenenciaVivienda: string; // propia, arrendada
  aguaPotable: string;
  tipoBano: string;
  numBanos: string;
  numHabitaciones: string;
  numPersonasHogar: string;
  registroSocialHogares: string; // SI/NO
  numTrabajadoresHogar: string;
  alumnoPrioritario: string;
  tieneHermanosEnColegio: string;
  cursoHermanos: string;

  // 5. Transporte y Estudio
  medioTransporte: string;
  tiempoTraslado: string;
  apoyoAprendizaje: string; // SI/NO
  lugarEstudio: string; // SI/NO
  calificacionLugar: string; // 1.0 - 7.0

  // 6. Apoderado Titular
  programaSocial: string; // SI/NO
  programaSocialNombre: string;
  apoderadoNombre: string;
  apoderadoCelular: string;
  apoderadoRut: string;
  apoderadoEmail: string;
  apoderadoNivelEducacional: string;
  apoderadoSituacionLaboral: string;
  apoderadoLugarTrabajo: string; // Hogar/Fuera

  // Apoderado Suplente
  suplenteNombre: string;
  suplenteCelular: string;
  suplenteRut: string;
  suplenteEmail: string;

  // 7. Antecedentes Académicos
  colegioProcedencia: string;
  repetidoCurso: string;
  cursoRepetido: string;
  programaPIE: string;
  diagnosticoPIE: string;

  // 8. Salud
  problemaVisual: string;
  problemaAuditivo: string;
  problemaCardiaco: string;
  problemaColumna: string;
  padeceEnfermedad: string;
  nombreEnfermedad: string;
  tomaMedicamento: string;
  nombreMedicamento: string;
  esAlergico: string;
  nombreAlergia: string;
  medicamentoContraindicado: string;
  nombreMedicamentoContra: string;
  impedimentoFisico: string;
  motivoImpedimento: string;
  peso: string;
  talla: string;
  grupoSanguineo: string;

  // 9. Retiro
  retiroNombre1: string;
  retiroRut1: string;
  retiroCelular1: string;
  retiroParentesco1: string;
  retiroNombre2: string;
  retiroRut2: string;

  // 10. Verificaciones
  aceptaReglamento: boolean;
  informacionFidedigna: boolean;
  autorizaFotos: boolean;
  
  // Firmas (Placeholder for names)
  nombreFirmante: string;
  rutFirmante: string;
}

export const initialData: EnrollmentData = {
  id: '', submittedAt: '',
  curso: '', apellidoPaterno: '', apellidoMaterno: '', nombres: '', rut: '', nacionalidad: '', fechaNacimiento: '', lugarNacimiento: '', edad: '', domicilio: '', sector: '', prevision: '', etnia: '', celularEmergencia: '', cultoReligioso: '',
  padreNombre: '', padreRut: '', padreNacionalidad: '', padreFechaNacimiento: '', padreEdad: '', padreNivelEducacional: '', padreEmail: '', padreDomicilio: '', padreSector: '', padreCelular: '', padreOcupacion: '',
  madreNombre: '', madreRut: '', madreNacionalidad: '', madreFechaNacimiento: '', madreEdad: '', madreNivelEducacional: '', madreEmail: '', madreDomicilio: '', madreSector: '', madreCelular: '', madreOcupacion: '',
  viveCon: '', tipoVivienda: '', tenenciaVivienda: '', aguaPotable: '', tipoBano: '', numBanos: '', numHabitaciones: '', numPersonasHogar: '', registroSocialHogares: '', numTrabajadoresHogar: '', alumnoPrioritario: '', tieneHermanosEnColegio: '', cursoHermanos: '',
  medioTransporte: '', tiempoTraslado: '', apoyoAprendizaje: '', lugarEstudio: '', calificacionLugar: '',
  programaSocial: '', programaSocialNombre: '', apoderadoNombre: '', apoderadoCelular: '', apoderadoRut: '', apoderadoEmail: '', apoderadoNivelEducacional: '', apoderadoSituacionLaboral: '', apoderadoLugarTrabajo: '',
  suplenteNombre: '', suplenteCelular: '', suplenteRut: '', suplenteEmail: '',
  colegioProcedencia: '', repetidoCurso: '', cursoRepetido: '', programaPIE: '', diagnosticoPIE: '',
  problemaVisual: '', problemaAuditivo: '', problemaCardiaco: '', problemaColumna: '', padeceEnfermedad: '', nombreEnfermedad: '', tomaMedicamento: '', nombreMedicamento: '', esAlergico: '', nombreAlergia: '', medicamentoContraindicado: '', nombreMedicamentoContra: '', impedimentoFisico: '', motivoImpedimento: '', peso: '', talla: '', grupoSanguineo: '',
  retiroNombre1: '', retiroRut1: '', retiroCelular1: '', retiroParentesco1: '', retiroNombre2: '', retiroRut2: '',
  aceptaReglamento: false, informacionFidedigna: false, autorizaFotos: false,
  nombreFirmante: '', rutFirmante: ''
};