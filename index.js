import dotenv from 'dotenv';
import { ChatBedrockConverse } from "@langchain/aws";
import { HumanMessage } from "@langchain/core/messages";

dotenv.config();

const model = new ChatBedrockConverse({
  model: process.env.BEDROCK_MODEL_ID ?? "anthropic.claude-3-5-sonnet-20240620-v1:0",  
  region: process.env.BEDROCK_AWS_REGION ?? "us-east-1",
  temperature: 0.7, // Controls randomness: 0.0 = deterministic, 1.0 = very random
  credentials: {
    accessKeyId: "dummy", // Required by AWS SDK but not used with bearer token
    secretAccessKey: "dummy", // Required by AWS SDK but not used with bearer token
    sessionToken: process.env.AWS_BEARER_TOKEN_BEDROCK,
  },
});

const response = await model.invoke([new HumanMessage("Hello world!")]);

console.log("Response:", response.content);

