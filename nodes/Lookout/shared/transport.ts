import type {
  IDataObject,
  IExecuteFunctions,
  IHttpRequestMethods,
} from "n8n-workflow";
import { NodeOperationError } from "n8n-workflow";
import type { LookoutOperationSpec } from "./types";

const NON_ALPHANUMERIC = /[^A-Za-z0-9]+/g;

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

  const response = await this.helpers.httpRequestWithAuthentication.call(
    this,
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
