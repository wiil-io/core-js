"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StorageTier = exports.KnowledgeTypes = exports.KnowledgeBaseProcessingStatus = void 0;
var KnowledgeBaseProcessingStatus;
(function (KnowledgeBaseProcessingStatus) {
    KnowledgeBaseProcessingStatus["PENDING"] = "pending";
    KnowledgeBaseProcessingStatus["PROCESSING"] = "processing";
    KnowledgeBaseProcessingStatus["COMPLETED"] = "completed";
    KnowledgeBaseProcessingStatus["FAILED"] = "failed";
})(KnowledgeBaseProcessingStatus || (exports.KnowledgeBaseProcessingStatus = KnowledgeBaseProcessingStatus = {}));
var KnowledgeTypes;
(function (KnowledgeTypes) {
    KnowledgeTypes["DOCUMENT"] = "document";
    KnowledgeTypes["URL"] = "url";
    KnowledgeTypes["BUSINESS_WEBSITE"] = "business_website";
    KnowledgeTypes["CORPUS"] = "corpus";
    KnowledgeTypes["BATCH_DOCUMENT"] = "batch_document";
})(KnowledgeTypes || (exports.KnowledgeTypes = KnowledgeTypes = {}));
var StorageTier;
(function (StorageTier) {
    StorageTier["FIRESTORE"] = "firestore";
    StorageTier["CLOUD_STORAGE_STANDARD"] = "cloud_storage_standard";
    StorageTier["CLOUD_STORAGE_COLDLINE"] = "cloud_storage_coldline";
})(StorageTier || (exports.StorageTier = StorageTier = {}));
