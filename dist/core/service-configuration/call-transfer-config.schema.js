"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AgentCallTransferWiringSchema = exports.HandoverDestinationType = void 0;
const zod_1 = require("zod");
/**
 * @fileoverview Agent call transfer wiring schema definitions.
 *
 * An agent's live call transfer destinations are resolved by the platform from the agent's
 * handover policy assignments. Each destination is a bridge that owns its transfer number, so the
 * agent only carries a read-only reference to the bridges it is wired to.
 *
 * @module service-configuration/call-transfer-config
 */
/**
 * Kind of handover destination a call transfer bridge resolves to.
 *
 * @enum {string}
 */
var HandoverDestinationType;
(function (HandoverDestinationType) {
    /** A team or unit of human operators */
    HandoverDestinationType["HUMAN_UNIT"] = "HUMAN_UNIT";
    /** A specific human user account */
    HandoverDestinationType["HUMAN_ACCOUNT"] = "HUMAN_ACCOUNT";
    /** Another AI agent */
    HandoverDestinationType["AGENT"] = "AGENT";
})(HandoverDestinationType || (exports.HandoverDestinationType = HandoverDestinationType = {}));
/**
 * Zod schema for one phone-reachable handover destination an agent is wired to.
 *
 * @remarks
 * Read-only. The wiring is resolved by the platform from the agent's handover policy assignments
 * and is never supplied when creating or updating an agent. The transfer number lives on the
 * destination bridge, not on the agent.
 *
 * @typedef {Object} AgentCallTransferWiringProperties
 * @property {string} bridgeId - Destination bridge that carries the transfer number
 * @property {HandoverDestinationType} destinationType - Kind of destination the bridge resolves to
 *
 * @example
 * ```typescript
 * const wiring: AgentCallTransferWiring = {
 *   bridgeId: 'bridge_sales_desk',
 *   destinationType: HandoverDestinationType.HUMAN_UNIT
 * };
 * ```
 */
exports.AgentCallTransferWiringSchema = zod_1.z.object({
    bridgeId: zod_1.z.string().min(1).describe("Destination bridge that carries the transfer number for this handover destination"),
    destinationType: zod_1.z.enum(HandoverDestinationType).describe("Kind of destination the bridge resolves to: HUMAN_UNIT (a team), HUMAN_ACCOUNT (a specific user) or AGENT (another AI agent)"),
}).describe("A destination an agent can transfer a live call to");
