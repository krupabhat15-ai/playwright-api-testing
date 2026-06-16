const billingTestData = {
    happyPathPayload: {
        customer_id: "cust_99x827",
        billing_details: {
            first_name: "Shrikrupa",
            last_name: "Bhat",
            email: "krupabhat15@gmail.com",
            country_code: "GB"
        },
        plan_items: [
            { "plan_id": "tier_pro_monthly", "quantity": 3, "discount_code": "SUMMER_20" }
        ],
        payment_gateway: "stripe",
        tax_exempt: false,
        metadata: {
            source_channel: "linkedin_outreach",
            environment: "production"
        }
    },
    emptyPlanPayload: {
        customer_id: "cust_99x827",
        billing_details: {
            first_name: "Shrikrupa",
            last_name: "Bhat",
            email: "krupabhat15@gmail.com",
            country_code: "GB"
        },
        plan_items: [], // Intentionally empty to trigger error
        payment_gateway: "stripe",
        tax_exempt: false,
        metadata: {
            source_channel: "linkedin_outreach",
            environment: "production"
        }
    },
    missingEmailPayload: {
        customer_id: "cust_99x827",
        billing_details: {
            first_name: "Shrikrupa",
            last_name: "Bhat",
            // email is omitted intentionally to trigger validation
            country_code: "GB"
        },
        plan_items: [
            { "plan_id": "tier_pro_monthly", "quantity": 3, "discount_code": "SUMMER_20" }
        ],
        payment_gateway: "stripe",
        tax_exempt: false,
        metadata: {
            source_channel: "linkedin_outreach",
            environment: "production"
        }
    }
};

module.exports = { billingTestData };
