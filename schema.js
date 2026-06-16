const billingSchemas = {
    happyPathResponse: {
        "type": "object",
        "required": ["subscription_id", "customer_id"],
        "properties": {
            "subscription_id": { "type": "string" },
            "customer_id": { "type": "string" }
        },
        "additionalProperties": false
    },
    // Unified error schema for all 400 Bad Request responses
    errorResponse: {
        "type": "object",
        "required": ["error"],
        "properties": {
            "error": { "type": "string" }
        },
        "additionalProperties": false
    }
};

module.exports = { billingSchemas };
