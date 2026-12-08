import type {
  IDataObject,
  IExecuteFunctions,
  IHttpRequestMethods,
} from "n8n-workflow";
import { NodeOperationError } from "n8n-workflow";
import type { LookoutOperationSpec } from "./types";

const NON_ALPHANUMERIC = /[^A-Za-z0-9]+/g;
const PAGE_PARAM = "page";
const PER_PAGE_PARAM = "per";
const FIRST_PAGE = 1;
const MAX_PER_PAGE = 250;
const MAX_PAGES = 1000;
const DEFAULT_LIMIT = 50;

interface PaginationOptions {
  returnAll: boolean;
  limit: number;
  perPage: number;
}

function parameterName(
  operation: string,
  section: string,
  apiName: string,
): string {
  const cleaned = apiName
    .replace(NON_ALPHANUMERIC, "_")
    .replace(/^_+|_+$/g, "");

  return `${operation}_${section}_${cleaned}`;
}

function optionName(operation: string, name: string): string {
  return `${operation}_${name}`;
}

function readPagination(
  context: IExecuteFunctions,
  operation: string,
  itemIndex: number,
): PaginationOptions {
  const returnAll = context.getNodeParameter(
    optionName(operation, "return_all"),
    itemIndex,
    false,
  ) as boolean;

  if (returnAll) {
    return { returnAll, limit: 0, perPage: MAX_PER_PAGE };
  }

  const rawLimit = context.getNodeParameter(
    optionName(operation, "limit"),
    itemIndex,
    DEFAULT_LIMIT,
  );
  const requested = Number(rawLimit);
  const limit =
    Number.isFinite(requested) && requested > 0
      ? Math.trunc(requested)
      : DEFAULT_LIMIT;
  const perPage = Math.min(limit, MAX_PER_PAGE);

  return { returnAll, limit, perPage };
}

function readRecords(response: IDataObject): IDataObject[] | undefined {
  const records = response.data;
  if (!Array.isArray(records)) {
    return undefined;
  }

  return records as IDataObject[];
}

function readMeta(response: IDataObject): IDataObject | undefined {
  const meta = response.meta;
  if (!meta || typeof meta !== "object" || Array.isArray(meta)) {
    return undefined;
  }

  return meta as IDataObject;
}

function readPageCount(response: IDataObject): number | undefined {
  const pagination = readMeta(response)?.pagination;
  if (!pagination || typeof pagination !== "object" || Array.isArray(pagination)) {
    return undefined;
  }

  const totalPages = (pagination as IDataObject).total_pages;
  if (typeof totalPages !== "number" || !Number.isFinite(totalPages)) {
    return undefined;
  }

  return totalPages;
}

function parseJson(
  context: IExecuteFunctions,
  value: unknown,
  label: string,
  itemIndex: number,
): unknown {
  if (typeof value !== "string") {
    return value;
  }

  const text = value.trim();
  if (text === "") {
    return undefined;
  }

  try {
    return JSON.parse(text) as unknown;
  } catch {
    throw new NodeOperationError(
      context.getNode(),
      `${label} is not valid JSON.`,
      { itemIndex },
    );
  }
}

function buildQuery(
  context: IExecuteFunctions,
  operation: string,
  spec: LookoutOperationSpec,
  itemIndex: number,
): IDataObject {
  const query: IDataObject = {};
  if (!spec.queryParams?.length) {
    return query;
  }

  const filters = context.getNodeParameter(
    spec.queryCollection ?? "",
    itemIndex,
    {},
  ) as IDataObject;

  for (const apiName of spec.queryParams) {
    const paramName = parameterName(operation, "q", apiName);
    const rawValue = filters[paramName];
    if (rawValue === undefined || rawValue === null || rawValue === "") {
      continue;
    }

    if (spec.queryObjects?.includes(apiName)) {
      const object = parseJson(
        context,
        rawValue,
        `The ${apiName} filter`,
        itemIndex,
      );
      if (object && typeof object === "object" && !Array.isArray(object)) {
        for (const [key, value] of Object.entries(object as IDataObject)) {
          if (value !== undefined && value !== null && value !== "") {
            query[`${apiName}[${key}]`] = value as IDataObject[string];
          }
        }
      }
      continue;
    }

    if (spec.queryArrays?.includes(apiName)) {
      const array = parseJson(
        context,
        rawValue,
        `The ${apiName} filter`,
        itemIndex,
      );
      if (Array.isArray(array) && array.length > 0) {
        query[apiName.replace(/\[\]$/, "")] = array as IDataObject[string];
      }
      continue;
    }

    query[apiName] = rawValue as IDataObject[string];
  }

  return query;
}

function isEmpty(value: unknown): boolean {
  if (value === undefined || value === null || value === "") {
    return true;
  }
  if (Array.isArray(value)) {
    return value.length === 0;
  }
  if (typeof value === "object") {
    return Object.keys(value as IDataObject).length === 0;
  }

  return false;
}

function buildBody(
  context: IExecuteFunctions,
  operation: string,
  spec: LookoutOperationSpec,
  itemIndex: number,
): IDataObject | undefined {
  const body: IDataObject = {};

  if (spec.bodyJson) {
    const raw = context.getNodeParameter(
      parameterName(operation, "b", "data"),
      itemIndex,
      "",
    );
    const parsed = parseJson(context, raw, "The request body", itemIndex);
    if (parsed && typeof parsed === "object") {
      Object.assign(body, parsed as IDataObject);
    }
  } else {
    for (const apiName of spec.bodyRequired ?? []) {
      const raw = context.getNodeParameter(
        parameterName(operation, "b", apiName),
        itemIndex,
      );
      const value = spec.bodyJsonFields?.includes(apiName)
        ? parseJson(context, raw, `The ${apiName} field`, itemIndex)
        : raw;
      body[apiName] = value as IDataObject[string];
    }

    if (spec.bodyOptional?.length) {
      const additional = context.getNodeParameter(
        spec.bodyCollection ?? "",
        itemIndex,
        {},
      ) as IDataObject;
      for (const apiName of spec.bodyOptional) {
        const raw = additional[parameterName(operation, "b", apiName)];
        const value = spec.bodyJsonFields?.includes(apiName)
          ? parseJson(context, raw, `The ${apiName} field`, itemIndex)
          : raw;
        if (!isEmpty(value)) {
          body[apiName] = value as IDataObject[string];
        }
      }
    }
  }

  if (Object.keys(body).length === 0) {
    return undefined;
  }

  return spec.bodyWrapper ? { [spec.bodyWrapper]: body } : body;
}

async function requestLookout(
  context: IExecuteFunctions,
  spec: LookoutOperationSpec,
  url: string,
  query: IDataObject,
  body: IDataObject | undefined,
): Promise<IDataObject> {
  const response = await context.helpers.httpRequestWithAuthentication.call(
    context,
    "lookoutApi",
    {
      method: spec.method as IHttpRequestMethods,
      url,
      json: true,
      ...(Object.keys(query).length > 0 ? { qs: query } : {}),
      ...(body ? { body } : {}),
    },
  );

  return response as IDataObject;
}

async function executePaginatedOperation(
  context: IExecuteFunctions,
  operation: string,
  spec: LookoutOperationSpec,
  url: string,
  query: IDataObject,
  body: IDataObject | undefined,
  itemIndex: number,
): Promise<IDataObject> {
  const { returnAll, limit, perPage } = readPagination(context, operation, itemIndex);
  const records: IDataObject[] = [];
  let meta: IDataObject | undefined;
  let page = FIRST_PAGE;

  while (true) {
    const pageQuery = {
      ...query,
      [PAGE_PARAM]: page,
      [PER_PAGE_PARAM]: perPage,
    };
    const response = await requestLookout(context, spec, url, pageQuery, body);
    const batch = readRecords(response);

    if (!batch) {
      return response;
    }

    meta = readMeta(response) ?? meta;
    records.push(...batch);

    if (!returnAll && records.length >= limit) {
      break;
    }

    if (batch.length === 0) {
      break;
    }

    const totalPages = readPageCount(response);

    if (totalPages !== undefined && page >= totalPages) {
      break;
    }

    if (totalPages === undefined && batch.length < perPage) {
      break;
    }

    if (page >= MAX_PAGES) {
      break;
    }

    page += 1;
  }

  const data = returnAll ? records : records.slice(0, limit);

  return meta ? { data, meta } : { data };
}

export async function executeLookoutOperation(
  this: IExecuteFunctions,
  operation: string,
  spec: LookoutOperationSpec,
  itemIndex: number,
): Promise<IDataObject> {
  const credentials = await this.getCredentials("lookoutApi");
  const baseUrl = String(credentials.baseUrl ?? "").replace(/\/+$/, "");
  if (baseUrl === "") {
    throw new NodeOperationError(
      this.getNode(),
      "No base URL is configured in the Lookout API credential.",
      { itemIndex },
    );
  }

  let url = `${baseUrl}${spec.path}`;
  for (const apiName of spec.pathParams ?? []) {
    const value = this.getNodeParameter(
      parameterName(operation, "p", apiName),
      itemIndex,
    );
    url = url.replace(`{${apiName}}`, encodeURIComponent(String(value)));
  }

  const query = buildQuery(this, operation, spec, itemIndex);
  const body = buildBody(this, operation, spec, itemIndex);

  if (spec.paginated) {
    return await executePaginatedOperation(
      this,
      operation,
      spec,
      url,
      query,
      body,
      itemIndex,
    );
  }

  return await requestLookout(this, spec, url, query, body);
}
