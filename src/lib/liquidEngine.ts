import { Liquid } from "liquidjs";
const engine = new Liquid();

export const renderLiquid = async (content: string, variables: any) => {
  return engine.parseAndRender(content, variables);
};
