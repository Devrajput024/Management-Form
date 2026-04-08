/**
 * Type definitions for the application
 */

/**
 * Subject details for education sections
 */
export interface Subject {
  name: string
  marks: string
}

/**
 * Year details for diploma education
 */
export interface YearDetails {
  yearOfPassing: string
  subjects: string
  maximumMarks: string
  marksObtained: string
  percentage: string
}

/**
 * Aggregate or diploma marksheet details
 */
export interface AggregateDetails {
  maximumMarks: string
  marksObtained: string
  percentage: string
}

/**
 * Program selection form data
 */
export interface ProgramSelectionData {
  firstYearProgram: string
  secondYearProgram: string
  programmeName: string
  programmeCode: string
  preferredShift: string
  registrationNumber: string
  registrationDate: string
  rollNumber: string
  rank: string
}

/**
 * Applicant details form data
 */
export interface ApplicantData {
  name: string
  fatherName: string
  motherName: string
  dob: string
  address: string
  contact: string
  email: string
  category: string
  categoryCertificate: string
  region: string
}

/**
 * Education details for 10th standard
 */
export interface TenthData {
  board: string
  rollNumber: string
  yearOfPassing: string
  subjects: Record<string, Subject>
  totalMarksObtained: string
  maximumMarks: string
  percentage: string
  marksheetLink: string
}

/**
 * Education details for 12th standard
 */
export interface TwelfthData extends TenthData {
  pcmMarks: string
  pcmPercentage: string
}

/**
 * Diploma education details
 */
export interface DiplomaData {
  university: string
  rollNumber: string
  firstYear: YearDetails
  secondYear: YearDetails
  thirdYear: YearDetails
  aggregate: AggregateDetails
  marksheetLink: string
}

/**
 * Document upload links
 */
export interface DocumentsData {
  photoLink: string
  admitCardLink: string
  ipuFormLink: string
  candidateSignatureLink: string
  parentSignatureLink: string
  gapCertificateLink: string
  aadharCardLink: string
}

/**
 * Payment information
 */
export interface PaymentData {
  paymentProofLink: string
}

/**
 * Complete form data structure
 */
export interface FormDataType {
  programSelection: ProgramSelectionData
  applicant: ApplicantData
  tenth: TenthData
  twelfth: TwelfthData
  diploma: DiplomaData
  documents: DocumentsData
  payment: PaymentData
}

/**
 * Validation error details
 */
export interface ValidationError {
  field: string
  label: string
  message: string
}

/**
 * Form submission status
 */
export type SubmissionStatus = "idle" | "loading" | "success" | "error"

/**
 * Toast notification
 */
export interface Toast {
  id: string
  message: string
  type: "success" | "error" | "warning" | "info"
  duration?: number
}

/**
 * Google Forms submission response
 */
export interface GoogleFormResponse {
  status: "success" | "error"
  message: string
  timestamp: string
}
