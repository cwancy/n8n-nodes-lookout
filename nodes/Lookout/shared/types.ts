export interface LookoutOperationSpec {
  method: string;
  path: string;
  pathParams?: string[];
  queryParams?: string[];
  queryCollection?: string;
  queryArrays?: string[];
  queryObjects?: string[];
  paginated?: boolean;
  bodyRequired?: string[];
  bodyOptional?: string[];
  bodyCollection?: string;
  bodyJsonFields?: string[];
  bodyJson?: boolean;
  bodyWrapper?: string;
}
