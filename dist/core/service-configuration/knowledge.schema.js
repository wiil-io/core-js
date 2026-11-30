"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateBusinessWebsiteKnowledgeSourceSchema = exports.CreateTextKnowledgeSourceSchema = exports.KnowledgeSourceSchema = void 0;
const zod_1 = require("zod");
const base_schema_1 = require("../base.schema");
const type_definitions_1 = require("../type-definitions");
/**
 * @fileoverview Knowledge source schema definitions for managing AI knowledge bases.
 *
 * Knowledge Sources provide contextual information, documentation, and domain knowledge that
 * Instruction Configurations can reference to enhance agent capabilities. They support multiple
 * content types and intelligent storage tier management for cost optimization.
 *
 * @module service-configuration/knowledge
 */
/**
 * Zod schema for Knowledge Source validation.
 *
 * Knowledge Sources provide contextual information and domain knowledge for AI agents. They are
 * referenced by Instruction Configurations (1:N relationship) to give agents access to specific
 * information, documentation, or business knowledge needed for their tasks.
 *
 * @remarks
 * **Architecture Context:**
 * - **Relationship**: Referenced by Instruction Configurations via knowledgeSourceIds (1:N)
 * - **Purpose**: Provides domain knowledge, documentation, and context for agent responses
 * - **Storage Strategy**: Multi-tier storage (Firestore, Cloud Storage) with automatic optimization
 * - **Processing Pipeline**: Raw content â†’ Processing â†’ Prepared content optimized for AI consumption
 *
 * **Storage Tiers:**
 * - **firestore**: Fast access for frequently used knowledge (stored in database)
 * - **cloud_storage_standard** / **cloud_storage_coldline**: Cost-effective for less frequently accessed content
 * - **Automatic Optimization**: Access patterns drive tier migration for cost efficiency
 *
 * @typedef {Object} KnowledgeSourceProperties
 * @property {string} id - Unique identifier for the knowledge source
 * @property {string} name - Human-readable name for the knowledge source
 * @property {KnowledgeTypes} sourceType - Type of knowledge source ('document', 'url', 'business_website', 'corpus', 'batch_document')
 * @property {boolean} request_success - Flag indicating if the knowledge source creation and initial processing request was successful
 * @property {KnowledgeBaseProcessingStatus} processingStatus - Current processing status ('pending', 'processing', 'completed', 'failed') (default: 'pending')
 * @property {string | null} [content] - Raw extracted content from the knowledge source (may be null if using cloud storage)
 * @property {string | null} [prepped_content] - Processed and prepared content optimized for AI consumption with enhanced formatting
 * @property {string | null} [content_path] - Storage path for the raw content file in the storage system
 * @property {string | null} [prepped_content_path] - Storage path for the processed content file in the storage system
 * @property {string | null} [original_content_url] - Original source URL or upload URL where the content was obtained
 * @property {string | null} [stored_content_url] - Cloud storage URL for accessing the stored raw content
 * @property {string | null} [prepped_content_url] - Cloud storage URL for accessing the processed content
 * @property {number} [content_size] - Size of the raw content in bytes for storage tracking
 * @property {number} [prepped_content_size] - Size of the processed content in bytes after preparation
 * @property {StorageTier} storage_tier - Current storage tier for this knowledge source (default: 'firestore')
 * @property {number} [last_accessed] - Unix timestamp (milliseconds) when the knowledge source was last accessed by an agent
 * @property {number} access_count - Number of times this knowledge source has been accessed, used for tier optimization (default: 0)
 * @property {boolean} is_compressed - Flag indicating if the content is stored in compressed format to save space (default: false)
 * @property {number} [compression_ratio] - Compression ratio achieved if content is compressed (e.g., 0.5 for 50% compression)
 * @property {Record<string, any>} [metadata] - Additional metadata about the knowledge source (tags, categories, custom attributes)
 * @property {string | null} [original_content_type] - Original MIME type of the source content (e.g., 'application/pdf', 'text/html')
 * @property {string | null} [content_hash] - Hash of the content for deduplication and integrity verification
 * @property {number|null} createdAt - Unix timestamp (milliseconds) when created (default: current time; null for legacy records)
 * @property {number} [updatedAt] - Unix timestamp (milliseconds) when last updated
 *
 * @example
 * ```typescript
 * const knowledgeSource: KnowledgeSource = {
 *   id: '123*',
 *   name: 'Product Documentation',
 *   sourceType: KnowledgeTypes.DOCUMENT,
 *   request_success: true,
 *   processingStatus: KnowledgeBaseProcessingStatus.COMPLETED,
 *   content: 'Raw document content...',
 *   prepped_content: 'Processed content...',
 *   storage_tier: StorageTier.FIRESTORE,
 *   access_count: 42,
 *   is_compressed: false,
 *   createdAt: Date.now(),
 *   updatedAt: Date.now()
 * };
 * ```
 */
exports.KnowledgeSourceSchema = base_schema_1.BaseModelSchema.omit({ createdAt: true }).safeExtend({
    name: zod_1.z.string().describe("Human-readable name for the knowledge source (e.g., 'Product Documentation', 'Company Policies', 'Technical FAQs')"),
    sourceType: zod_1.z.enum(type_definitions_1.KnowledgeTypes).describe("Type of knowledge source determining how content is ingested: 'document' (file), 'url' (web page), 'business_website' (site crawl), 'corpus' (raw text) or 'batch_document' (multiple files)"),
    request_success: zod_1.z.boolean().describe("Flag indicating whether the knowledge source creation and initial processing request completed successfully"),
    processingStatus: zod_1.z.enum(type_definitions_1.KnowledgeBaseProcessingStatus).default(type_definitions_1.KnowledgeBaseProcessingStatus.PENDING).describe("Current processing status of the knowledge source: 'pending' (awaiting processing), 'processing' (being prepared), 'completed' (ready for use) or 'failed' (processing error)"),
    // Content storage
    content: zod_1.z.string().optional().nullable().describe("Raw extracted content from the knowledge source stored inline (null if content is stored in cloud storage for size optimization)"),
    prepped_content: zod_1.z.string().optional().nullable().describe("Processed and prepared content optimized for AI consumption with enhanced formatting, structure, and metadata (null if stored in cloud storage)"),
    content_path: zod_1.z.string().optional().nullable().describe("Storage path for the raw content file in the cloud storage system (e.g., 'knowledge/org-123/doc-456/content.txt')"),
    prepped_content_path: zod_1.z.string().optional().nullable().describe("Storage path for the processed content file in the cloud storage system (e.g., 'knowledge/org-123/doc-456/prepped.txt')"),
    // Public URLs for client access
    original_content_url: zod_1.z.string().optional().nullable().describe("Original source URL or upload URL where the content was obtained (for traceability and re-ingestion)"),
    stored_content_url: zod_1.z.string().optional().nullable().describe("Cloud storage URL for accessing the stored raw content via HTTP (signed URL or public URL)"),
    prepped_content_url: zod_1.z.string().optional().nullable().describe("Cloud storage URL for accessing the processed content via HTTP (signed URL or public URL)"),
    // Storage metadata
    content_size: zod_1.z.number().optional().describe("Size of the raw content in bytes, used for storage quota tracking and tier optimization decisions"),
    prepped_content_size: zod_1.z.number().optional().describe("Size of the processed content in bytes after preparation and enhancement"),
    storage_tier: zod_1.z.enum(type_definitions_1.StorageTier).default(type_definitions_1.StorageTier.FIRESTORE).describe("Current storage tier for this knowledge source: 'firestore' for frequently accessed content, 'cloud_storage_standard' or 'cloud_storage_coldline' for infrequently accessed content"),
    createdAt: zod_1.z.number().nullable().default(() => Date.now()).describe("Unix timestamp (milliseconds) when the knowledge source was created (defaults to the current time when omitted; null for legacy records without a creation time)"),
    // Access tracking for tier optimization
    last_accessed: zod_1.z.number().optional().describe("Unix timestamp (milliseconds) when the knowledge source was last accessed by an agent, used for automatic tier migration"),
    access_count: zod_1.z.number().default(0).describe("Number of times this knowledge source has been accessed by agents, used to determine optimal storage tier placement"),
    // Compression info
    is_compressed: zod_1.z.boolean().default(false).describe("Flag indicating whether the content is stored in compressed format (e.g., gzip) to reduce storage costs"),
    compression_ratio: zod_1.z.number().optional().describe("Compression ratio achieved if content is compressed (e.g., 0.5 means compressed to 50% of original size)"),
    metadata: zod_1.z.record(zod_1.z.string(), zod_1.z.any()).optional().default({}).describe("Additional metadata about the knowledge source including tags, categories, custom attributes, source information, or processing details"),
    original_content_type: zod_1.z.string().optional().nullable().describe("Original MIME type of the source content (e.g., 'application/pdf', 'text/html', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document')"),
    content_hash: zod_1.z.string().optional().nullable().describe("Hash of the content (e.g., SHA-256) for deduplication, change detection, and integrity verification"),
});
/**
 * Strategy applied to a knowledge source's existing content when it is ingested again.
 */
const KnowledgeMergeStrategySchema = zod_1.z.enum(['merge', 'overwrite']).default('merge').describe("Strategy for handling content when updating an existing knowledge source: 'merge' (combine with existing content) or 'overwrite' (replace existing content) (default: 'merge')");
/**
 * Zod schema for creating a knowledge source from raw text content.
 *
 * Accepts only caller-supplied fields â€” the raw text and optional naming/metadata. All storage,
 * processing, tier, and tracking fields are assigned by the system during ingestion. Text knowledge
 * sources are ingested and stored as `CORPUS`-type knowledge sources.
 *
 * @typedef {Object} CreateTextKnowledgeSource
 * @property {string|null} [name] - Optional human-readable name; the server may auto-name from content if omitted
 * @property {string} content - Raw text content to ingest (at least 1000 characters)
 * @property {Record<string, any>} [metadata] - Additional metadata (tags, categories, custom attributes)
 * @property {'merge'|'overwrite'} [merge_strategy='merge'] - Strategy for handling content when updating an existing knowledge source
 */
exports.CreateTextKnowledgeSourceSchema = zod_1.z.object({
    name: zod_1.z.string().nullable().optional().describe("Optional human-readable name for the text knowledge source; the server may derive one from the content if omitted"),
    content: zod_1.z.string().min(1000, "Content must be at least 1000 characters").describe("Raw text content to ingest as a new knowledge source (minimum 1000 characters; stored as a CORPUS knowledge source)"),
    metadata: zod_1.z.record(zod_1.z.string(), zod_1.z.any()).optional().describe("Additional metadata for the knowledge source including tags, categories, or custom attributes"),
    merge_strategy: KnowledgeMergeStrategySchema,
}).describe("Payload for creating a knowledge source from raw text content (ingested and stored as a CORPUS knowledge source)");
/**
 * Zod schema for creating a knowledge source by crawling a business website.
 *
 * The platform crawls the site from `websiteUrl`, following links up to `crawlDepth` levels and
 * processing at most `maxPages` pages, and stores the result as a `BUSINESS_WEBSITE`-type knowledge
 * source. All storage, processing, tier, and tracking fields are assigned by the system.
 *
 * @typedef {Object} CreateBusinessWebsiteKnowledgeSource
 * @property {string} name - Human-readable name for the knowledge source (required, non-empty)
 * @property {KnowledgeTypes.BUSINESS_WEBSITE} sourceType - Always 'business_website'
 * @property {string} websiteUrl - Base URL of the website to crawl, including http:// or https://
 * @property {number} [crawlDepth=2] - Maximum depth to crawl from the base URL (integer, 1-5)
 * @property {number} [maxPages=25] - Maximum number of pages to crawl and process (integer, 1-25)
 * @property {'merge'|'overwrite'} [merge_strategy='merge'] - Strategy for handling content when updating an existing knowledge source
 *
 * @example
 * ```typescript
 * const websiteSource: CreateBusinessWebsiteKnowledgeSource = {
 *   name: 'Company Website',
 *   sourceType: KnowledgeTypes.BUSINESS_WEBSITE,
 *   websiteUrl: 'https://www.example.com',
 *   crawlDepth: 2,
 *   maxPages: 25,
 *   merge_strategy: 'merge'
 * };
 * ```
 */
exports.CreateBusinessWebsiteKnowledgeSourceSchema = zod_1.z.object({
    name: zod_1.z.string().min(1, "Name is required").describe("Human-readable name for the knowledge source (e.g., 'Company Website')"),
    sourceType: zod_1.z.literal(type_definitions_1.KnowledgeTypes.BUSINESS_WEBSITE).describe("Knowledge source type for crawling an entire business website; always 'business_website'"),
    websiteUrl: zod_1.z.string().url("Must be a valid website URL").describe("Base URL of the business website to crawl for content; must include http:// or https://"),
    crawlDepth: zod_1.z.number().int().min(1).max(5).default(2).describe("Maximum depth to crawl from the base URL, 1-5 levels deep (default: 2)"),
    maxPages: zod_1.z.number().int().min(1).max(25).default(25).describe("Maximum number of pages to crawl and process from the website, 1-25 (default: 25)"),
    merge_strategy: KnowledgeMergeStrategySchema,
}).describe("Payload for creating a knowledge source by crawling a business website (stored as a BUSINESS_WEBSITE knowledge source)");
