// free signals: https://194-242-56-10.sslip.io/m/gh
import { ChatOpenAI } from '@langchain/openai';

import { config } from './const';

export const model = new ChatOpenAI({
  configuration: { baseURL: process.env.OPENAI_PROXY_URL },
  maxRetries: 4,
  model: config.modelName,
  temperature: config.temperature,
});
