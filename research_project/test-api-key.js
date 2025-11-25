require('dotenv').config();

const API_KEY = process.env.GOOGLE_API_KEY;
const MODEL_NAME = "gemini-2.5-flash-preview-09-2025";

console.log("\n=== Google Gemini API Key Test ===\n");

if (!API_KEY) {
    console.error("❌ ERROR: No API key found in .env file");
    process.exit(1);
}

console.log("✓ API Key found");
console.log(`  Key (first 20 chars): ${API_KEY.substring(0, 20)}...`);

async function testApiKey() {
    try {
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${API_KEY}`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: "Hello, say 'API Key is valid!' if you can read this."
                        }]
                    }]
                })
            }
        );

        const result = await response.json();

        if (response.status === 403) {
            console.error("\n❌ API Key is INVALID or DISABLED");
            console.error("   Status: 403 Forbidden");
            console.error("   This means:");
            console.error("   • Your API key doesn't have Gemini API enabled");
            console.error("   • Your API key has expired or been revoked");
            console.error("   • Your Google Cloud project billing is not set up");
            console.error("\n   Solution: Get a new key from https://aistudio.google.com/app/apikey");
            process.exit(1);
        }

        if (response.status === 429) {
            console.error("\n⚠️  Rate Limited");
            console.error("   Status: 429 Too Many Requests");
            console.error("   Your API key is valid but you've exceeded rate limits");
            process.exit(1);
        }

        if (response.status === 400) {
            console.error("\n❌ Bad Request");
            console.error("   Status: 400");
            console.error("   Error:", result.error?.message);
            process.exit(1);
        }

        if (!response.ok) {
            console.error(`\n❌ Unexpected Error`);
            console.error(`   Status: ${response.status}`);
            console.error("   Response:", JSON.stringify(result, null, 2));
            process.exit(1);
        }

        console.log("\n✅ API Key is VALID and ACTIVE!");
        console.log("   Status: 200 OK");
        console.log("\n   Response from AI:");
        
        const content = result.candidates?.[0]?.content?.parts?.[0]?.text;
        if (content) {
            console.log(`   "${content}"`);
        }
        
        console.log("\n✓ Your application should now work correctly!");
        process.exit(0);

    } catch (error) {
        console.error("\n❌ Network Error:", error.message);
        console.error("\n   Possible causes:");
        console.error("   • No internet connection");
        console.error("   • Network firewall blocking Google APIs");
        console.error("   • DNS resolution issues");
        process.exit(1);
    }
}

testApiKey();
