import type {
  IDataObject,
  JsonObject,
  IExecuteFunctions,
  INodeExecutionData,
  INodeType,
  INodeTypeDescription,
} from "n8n-workflow";
import {
  NodeApiError,
  NodeConnectionTypes,
  NodeOperationError,
} from "n8n-workflow";
import { descriptions } from "./descriptions";
import { operations } from "./shared/registry";
import { executeLookoutOperation } from "./shared/transport";

export class Lookout implements INodeType {
  description: INodeTypeDescription = {
    displayName: "Lookout",
    name: "lookout",
    icon: {
      light: "file:../../icons/lookout.svg",
      dark: "file:../../icons/lookout.dark.svg",
    },
    group: ["input"],
    version: 1,
    subtitle: '={{$parameter["operation"]}}',
    description: "Interact with the Lookout care management API",
    defaults: {
      name: "Lookout",
    },
    usableAsTool: true,
    inputs: [NodeConnectionTypes.Main],
    outputs: [NodeConnectionTypes.Main],
    credentials: [
      {
        name: "lookoutApi",
        required: true,
      },
    ],
    properties: [...descriptions],
  };

  async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
    const items = this.getInputData();
    const returnData: INodeExecutionData[] = [];

    for (let itemIndex = 0; itemIndex < items.length; itemIndex++) {
      const operation = this.getNodeParameter("operation", itemIndex) as string;
      const spec = operations[operation];

      if (!spec) {
        throw new NodeOperationError(
          this.getNode(),
          `Unknown operation "${operation}".`,
          {
            itemIndex,
          },
        );
      }

      try {
        const response = await executeLookoutOperation.call(
          this,
          operation,
          spec,
          itemIndex,
        );
        returnData.push({
          json: response as IDataObject,
          pairedItem: { item: itemIndex },
        });
      } catch (error) {
        if (this.continueOnFail()) {
          returnData.push({
            json: { error: (error as Error).message },
            pairedItem: { item: itemIndex },
          });
          continue;
        }
        throw new NodeApiError(this.getNode(), error as JsonObject, {
          itemIndex,
        });
      }
    }

    return [returnData];
  }
}
