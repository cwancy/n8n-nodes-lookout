export interface LookoutOperationSpec {
  method: string;
  path: string;
  pathParams?: string[];
  queryParams?: string[];
  queryCollection?: string;
  queryArrays?: string[];
  queryObjects?: string[];
  bodyRequired?: string[];
  bodyOptional?: string[];
  bodyCollection?: string;
  bodyJsonFields?: string[];
  bodyJson?: boolean;
  bodyWrapper?: string;
}
