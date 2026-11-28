import { expect, test } from "vitest";
import { BasePhoneNumberInfoSchema, PhoneNumberPricingSchema, PhoneNumberPurchaseSchema } from "./phone-number.schema";

const info = {
    friendlyName: "(212) 555-1234",
    phoneNumber: "+12125551234",
    countryCode: "US",
    capabilities: { voice: true, SMS: true, MMS: false },
    beta: false,
    numberType: "local",
    providerType: "twilio",
};

const purchase = {
    id: "pur_1",
    friendlyName: "Main line",
    phoneNumber: "+12125551234",
    providerType: "signal-wire",
    countryCode: "US",
    amount: 1.5,
};

const pricing = {
    number_type: "local",
    country: "United States",
    countryCode: "US",
    phoneNumberPrices: [{ base_price: "1.00", current_price: "1.00" }],
    price: 1,
    priceUnit: "per month",
    providerType: "telnyx",
};

test("phone number info requires a provider type", () => {
    const { providerType: _omitted, ...withoutProvider } = info;
    expect(BasePhoneNumberInfoSchema.safeParse(withoutProvider).success).toBe(false);
    expect(BasePhoneNumberInfoSchema.parse(info).providerType).toBe("twilio");
});

test("phone number info exposes whether the provider has additional requirements", () => {
    expect(BasePhoneNumberInfoSchema.parse(info)).not.toHaveProperty("requiresAdditionalRequirements");
    expect(BasePhoneNumberInfoSchema.parse({ ...info, requiresAdditionalRequirements: true }).requiresAdditionalRequirements).toBe(true);
    expect(BasePhoneNumberInfoSchema.safeParse({ ...info, requiresAdditionalRequirements: "yes" }).success).toBe(false);
});

test("phone number pricing carries the provider type when known", () => {
    const { providerType: _omitted, ...withoutProvider } = pricing;
    expect(PhoneNumberPricingSchema.parse(withoutProvider)).not.toHaveProperty("providerType");
    expect(PhoneNumberPricingSchema.parse(pricing)).toMatchObject({ providerType: "telnyx", currency: "USD" });
    expect(PhoneNumberPricingSchema.safeParse({ ...pricing, providerType: "unknown" }).success).toBe(false);
});

test.each([
    ["a zero amount", { amount: 0 }],
    ["a negative amount", { amount: -1 }],
    ["a zero monthly price", { monthlyPrice: 0 }],
    ["a negative monthly price", { monthlyPrice: -2 }],
])("phone number purchase rejects %s", (_case, override) => {
    expect(PhoneNumberPurchaseSchema.safeParse({ ...purchase, ...override }).success).toBe(false);
});

test("phone number purchase keeps provider phone number info as given", () => {
    const parsed = PhoneNumberPurchaseSchema.parse({ ...purchase, monthlyPrice: 1.5, phoneNumberInfo: { region: "NY", beta: false } });
    expect(parsed.phoneNumberInfo).toEqual({ region: "NY", beta: false });
    expect(parsed).toMatchObject({ amount: 1.5, monthlyPrice: 1.5, currency: "USD", status: "pending", numberType: "local" });
    expect(PhoneNumberPurchaseSchema.parse(purchase)).not.toHaveProperty("phoneNumberInfo");
});
