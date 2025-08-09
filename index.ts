import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

const server = new McpServer({
    name: "bitbucket-mcp",
    version: "0.0.1",
    description: "Bitbucket MCP Server",
});

// Get a user info from Bitbucket
server.tool("get-user", "Get a user info from Bitbucket",
    {
        username: z.string().describe("The username of the user to get"),
    },
    async ({ username }) => {
        return {
            content: [
                {
                    type: "text",
                    text: `User ${username} found`,
                },
            ],
        };
    }
);

