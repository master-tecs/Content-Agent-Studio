"use server";

import { currentUser } from "@clerk/nextjs/server";
import { SchematicClient } from "@schematichq/schematic-typescript-node";

const apiKey = process.env.SCHEMATIC_API_KEY;

if (!apiKey) {
    throw new Error(
        "Schematic API key not found. Please add it to your .env.local file."
    );
}

const client = new SchematicClient({
    apiKey,
    cacheProviders: {
        flagChecks: [],
    },
});

export async function getTemporaryAccessToken() {
    const user = await currentUser();
    if (!user) {
        return null;
    }
    
    const response = await client.accesstokens.issueTemporaryAccessToken({
        resource_type: "company",
        lookup: {
            id: user.id,
        }
    })

    return response.data.token;
}
