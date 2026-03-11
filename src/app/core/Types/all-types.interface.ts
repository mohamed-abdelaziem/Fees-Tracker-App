export interface IDashBoardResponse {
  totalbatches: number
  totalamounttobereceived: number
  totalreceived: number
  totalpending: number
  batchwisestats: Batchwisestat[]
}

export interface Batchwisestat {
  batchid: number
  batchname: string
  totalamount: number
  totalreceived: number
  totalpending: number
}



export type IResponseOfAllEnrollments = IEnrollment[];

export interface IEnrollment {
  enrollmentId: number
  studentName: string
  contactNo: string
  totalFees: number
  emi1: number
  emi2: number
  emi3: number
  totalReceived: number
  status: string
  batchId: number
  batchName: string
};



export type IBacthes = IBacthe[];

export interface IBacthe {
  batchId: number
  batchName: string
  createdDate: string
}
