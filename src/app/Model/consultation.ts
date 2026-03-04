export interface Consultation {
  id?: number;
  codecons?: string;
  dateconsultation?: Date;
  rapport? : string;
  idpatient: number; // clé étrangère vers Patient

}
