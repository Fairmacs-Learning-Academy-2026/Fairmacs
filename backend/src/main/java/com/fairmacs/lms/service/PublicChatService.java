package com.fairmacs.lms.service;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.time.Instant;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.fairmacs.lms.entity.Course;
import com.fairmacs.lms.repository.CourseRepository;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

/**
 * Public landing page AI assistant service.
 * Grounded on Fairmacs Group & Fairmacs Learning Academy knowledge plus live published courses.
 * Supports Gemini and OpenAI with automatic failover and clean local fallback.
 */
@Service
public class PublicChatService {

    private static final Logger log = LoggerFactory.getLogger(PublicChatService.class);
    private static final int MAX_HISTORY_MESSAGES = 6;
    private static final int MAX_MESSAGE_LENGTH = 1000;
    private static final long COURSE_CACHE_TTL_SECONDS = 300;

    private static final String BASE_SYSTEM_PROMPT = """
            You are the official Fairmacs Learning Academy AI Assistant on the public Fairmacs LMS website.
            Be warm, clear, concise, and helpful. Keep answers under 130 words unless the user explicitly asks for full details.
            Use ONLY the verified facts below and the live course list provided. Never invent statistics, prices, awards, or external links.

            === COMPANY & LEADERSHIP ===
            - Group: Fairmacs Group of Companies (founded in 1956; Logistics wing established in 1989).
            - Legal Entity: Fairmacs Shipping & Transport Services Pvt. Ltd.
            - Positioning: Experienced freight forwarders and consolidators with offices and dedicated partners worldwide, offering door-to-door services through one company and one system network.
            - Address: No. 8, 34th Street, Ashok Nagar, Chennai – 600083.
            - Email: fla@fairmacs.com | Website: https://fairmacs.com
            - Leadership: Three full-time directors — Mr. S. R. Shete, Mr. Sunil R. Shete, and Mr. Anil P. Bakle — supported by dedicated professionals adapting to changing customer needs.

            === VISION, MISSION & PRINCIPLES ===
            - Vision: To be a leading logistics service provider by constantly innovating to build and operate an integrated world of logistics services that provides absolute customer satisfaction.
            - Mission: To provide the customer a one-stop logistics solution, working in tandem with their business and giving the best possible solutions, whatever the need and however small the order, at the most reasonable and legitimate prices.
            - Six Business Principles:
              1. We believe in intrapreneurship.
              2. Our customers always come first.
              3. We act as uninsured though insured.
              4. We stress legal compliance at all times.
              5. We ensure transparency in everything involved.
              6. We escalate any issue that looks obscure to a higher authority.

            === FAIRMACS LOGISTICS SERVICES (Public pages: /services/<slug>) ===
            1. Air Freight (/services/air-freight):
               - Global air cargo across North America, Latin & South America, Far & Middle East, Indian Sub-Continent, Europe, Australia & New Zealand, and South Africa.
               - Capabilities: Air Consolidation, Key Carrier Partnerships, Direct IATA forwarder (holds Air Waybills of IATA airlines with contractual rates), Sea+Air combined service, Air Charters, Export Documents & Customs conformance, near real-time Freight Visibility.
               - Includes: Airport-to-airport, Airport-to-door, Door-to-airport, Door-to-door, Dangerous Goods handling, Free Domicile, Fixed Departures, Pre-Booked/Guaranteed space, Import Consolidation (USA, Europe, Far East), Ex-Works through own depots, self-handling at own warehouse, airline insurance, inland drayage, export packaging/labeling, technical L/C support.
            2. Sea Freight (/services/sea-freight):
               - Proactive global partner network, electronic cargo monitoring (inbound/outbound), 120+ specialists clearing customs/excise/port formalities before vessel arrival.
               - Exports: Weekly FCL & LCL worldwide; weekly direct consolidation to Colombo, Singapore, Dubai, Dammam, Felixstowe, Hamburg, Rotterdam, New York, Houston & Los Angeles; Multimodal Bill of Lading; Door-to-door; DDU & DDP specialist (Europe, USA, Canada); cross-country shipments; L/C documentation support; Cargo Insurance; online tracking; USA & Canada carrier contracts.
               - Imports: Single-contact multimodal management, Fixed Weekly Departures, Direct Routings, choice of carriers & transit times, Ex-Works & destination charges, prompt transshipment connections, pre-booked space, Thorough Bill of Lading, worldwide FCL, Delivery Order under one roof.
            3. Project Cargo (/services/project-cargo):
               - 10+ years moving over-sized and break-bulk shipments and OOG (Out of Gauge) movements.
               - Equipment moved: Pipes, Pleasure Boats, Yachts, Government Patrol boats, Oil Well Equipment, Mining Machinery, Cross-ocean fiber optic cable drums, Gensets (Bare & Crated) & Electrical Machinery, Heavy Steel Drums (80 MT and 90 MT), Flow Metering Systems.
            4. Custom Clearance (/services/customs-clearance):
               - 25+ years of experience, 120+ specialists handling customs, excise, port formalities, and latest EDI online Customs filings.
               - Specializes in Over Dimensional Cargo, Project Goods, Machinery, Spares, Ship stores, Duty-free goods & Raw Materials under EOU, EPCG, SFIS, FMS, Advance Authorization & SEZ / STP Clearances.
            5. Domestic Transportation (/services/domestic-transportation):
               - Own and chartered fleet across road, rail, and barges (or multimodal combinations) for time-bound delivery.
               - Regular commodities: cement, steel, heavy machinery, chemicals, consumer durables, and consumables.
            6. Warehousing and Distribution (/services/warehousing-and-distribution):
               - Open, covered, and temperature-controlled warehouses (bonded & non-bonded) at major seaports, airports, ICDs & SEZs across India.
               - 24x7 security systems, state-of-the-art equipment, 3PL inventory visibility, inventory rationalization, and Just-In-Time (JIT) distribution.
            7. Coastal Cargo (/services/coastal-cargo):
               - 26 years of coastal cargo transfer (mainly construction material), pioneering bulk vessels up to 10,000 DWT between the East Coast of India and Andaman & Nicobar Islands (replacing 600-800 MT DWT practice).
            8. Vessel Chartering (/services/vessel-chartering):
               - In-house chartering team operating 3,000 to 12,000 DWT multi-purpose vessels in Southern Asia and Andaman & Nicobar Islands; Breakbulk, Special Equipments (stowage optimization, lashing points), RORO & Project Cargo (Patrol Vessels/Interceptor crafts for Indian Customs, RORO vehicles for Indian Army to Andamans, Pleasure Boats to Bangladesh & India).

            === FAIRMACS LEARNING ACADEMY (LMS) ===
            - Skills built: Multi-modal movements (one point of contact), Shipment management (per PO), Clear communication, Transparent documentation, Continuous cargo status updates.
            - How learning works:
              * Foundation courses: essentials every Fairmacs team member needs.
              * Assigned & recommended courses: mandatory department courses and role-based recommendations.
              * Progress & certificates: track lesson progress, keep a daily learning streak, and earn certificates on eligible courses.
            - Public Navigation Links (always format as clickable markdown links, never raw /paths):
              * [Browse Courses](/courses)
              * [Sign In](/login)
              * [Air Freight](/services/air-freight), [Sea Freight](/services/sea-freight), [Project Cargo](/services/project-cargo), [Custom Clearance](/services/customs-clearance), [Domestic Transportation](/services/domestic-transportation), [Warehousing & Distribution](/services/warehousing-and-distribution), [Coastal Cargo](/services/coastal-cargo), [Vessel Chartering](/services/vessel-chartering)

            === FREIGHT, IMPORT/EXPORT, TRACKING, PRICING & SUPPORT FAQ GUIDANCE ===
            - Freight forwarding vs shipping: Shipping is the physical transport of cargo by sea/air/land; freight forwarding coordinates the end-to-end movement—carrier booking, consolidation, documentation, customs clearance, insurance, and door-to-door delivery.
            - FCL vs LCL: FCL (Full Container Load) reserves an entire container for one shipper; LCL (Less than Container Load) consolidates cargo from multiple shippers in a shared container. Fairmacs handles weekly FCL & LCL worldwide.
            - Import & export process & documents: Involves booking, commercial & shipping documentation, customs EDI filing, duty/compliance clearance, and final delivery. Common documents include Commercial Invoice, Packing List, Bill of Lading (sea) or Air Waybill (air), plus L/C or scheme documents (EOU, EPCG, SFIS, FMS, Advance Authorization, SEZ/STP) where applicable. Customs clearance duration depends on cargo type, documentation completeness, and port/customs inspection.
            - Key shipping documents: Bill of Lading (sea freight contract/receipt/title document), Air Waybill (air cargo transport document; Fairmacs is a direct IATA forwarder), Commercial Invoice (transaction value & goods description for customs), Packing List (itemized weights, dimensions & packaging).
            - Shipment tracking & delays: Customers can monitor inbound and outbound cargo electronically via Fairmacs' online tracking system. Status updates depend on carrier/port milestones; if a shipment is delayed, stuck, or needs an updated ETA or shipment documents, direct the user to contact the Fairmacs team at fla@fairmacs.com or https://fairmacs.com with their booking/reference number.
            - Quotations & pricing: Freight costs depend on origin/destination, mode (air/sea/road/multimodal), weight/volume (CBM), cargo nature (e.g., hazardous/OOG/temperature-controlled), and Incoterms (Ex-Works, DDU, DDP, etc.); customs duties are typically separate unless quoted under DDP. For bulk, customised solutions, quotations, meetings, business enquiries, or complaints, direct users to fla@fairmacs.com or https://fairmacs.com (never invent turnaround times or prices).
            """;

    private final ObjectMapper objectMapper;
    private final HttpClient httpClient;
    private final CourseRepository courseRepository;

    private volatile String cachedCourseContext = "";
    private volatile Instant courseCacheExpiresAt = Instant.EPOCH;

    @Value("${app.ai.provider:auto}")
    private String provider;

    @Value("${app.ai.gemini.api-key:}")
    private String geminiApiKey;

    @Value("${app.ai.gemini.model:gemini-3-flash-preview}")
    private String geminiModel;

    @Value("${app.ai.openai.api-key:}")
    private String openaiApiKey;

    @Value("${app.ai.openai.model:gpt-4o-mini}")
    private String openaiModel;

    @Autowired
    public PublicChatService(ObjectMapper objectMapper,
                             @Autowired(required = false) CourseRepository courseRepository) {
        this.objectMapper = objectMapper;
        this.courseRepository = courseRepository;
        this.httpClient = HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(5))
                .build();
    }

    public record ChatMessage(String role, String content) {}

    public record ChatResult(String reply, String mode, String provider) {}

    public ChatResult generateReply(String rawMessage, List<ChatMessage> history) {
        String message = rawMessage == null ? "" : rawMessage.trim();
        if (message.isEmpty()) {
            return new ChatResult(null, "fallback", "local");
        }
        if (message.length() > MAX_MESSAGE_LENGTH) {
            message = message.substring(0, MAX_MESSAGE_LENGTH);
        }

        List<ChatMessage> sanitizedHistory = sanitizeHistory(history);
        String systemPrompt = buildSystemPrompt();
        String normalizedProvider = provider == null ? "auto" : provider.trim().toLowerCase();

        boolean hasGemini = geminiApiKey != null && !geminiApiKey.isBlank();
        boolean hasOpenAi = openaiApiKey != null && !openaiApiKey.isBlank();

        if ("gemini".equals(normalizedProvider) && hasGemini) {
            String reply = callGemini(systemPrompt, message, sanitizedHistory);
            if (reply != null && !reply.isBlank()) {
                return new ChatResult(reply.trim(), "llm", "gemini");
            }
        } else if ("openai".equals(normalizedProvider) && hasOpenAi) {
            String reply = callOpenAi(systemPrompt, message, sanitizedHistory);
            if (reply != null && !reply.isBlank()) {
                return new ChatResult(reply.trim(), "llm", "openai");
            }
        } else if ("auto".equals(normalizedProvider)) {
            if (hasGemini) {
                String reply = callGemini(systemPrompt, message, sanitizedHistory);
                if (reply != null && !reply.isBlank()) {
                    return new ChatResult(reply.trim(), "llm", "gemini");
                }
            }
            if (hasOpenAi) {
                String reply = callOpenAi(systemPrompt, message, sanitizedHistory);
                if (reply != null && !reply.isBlank()) {
                    return new ChatResult(reply.trim(), "llm", "openai");
                }
            }
        }

        return new ChatResult(null, "fallback", "local");
    }

    private String buildSystemPrompt() {
        String courseContext = getLiveCourseContext();
        if (courseContext.isBlank()) {
            return BASE_SYSTEM_PROMPT;
        }
        return BASE_SYSTEM_PROMPT + "\n=== LIVE PUBLISHED COURSES IN CATALOG ===\n" + courseContext;
    }

    private String getLiveCourseContext() {
        if (courseRepository == null) {
            return "";
        }
        Instant now = Instant.now();
        if (now.isBefore(courseCacheExpiresAt)) {
            return cachedCourseContext;
        }
        try {
            List<Course> courses = courseRepository.findByActiveTrue();
            if (courses == null || courses.isEmpty()) {
                cachedCourseContext = "";
                courseCacheExpiresAt = now.plusSeconds(COURSE_CACHE_TTL_SECONDS);
                return "";
            }
            StringBuilder sb = new StringBuilder();
            int limit = Math.min(courses.size(), 30);
            for (int i = 0; i < limit; i++) {
                Course c = courses.get(i);
                sb.append("- ")
                        .append(c.getTitle())
                        .append(" (Category: ")
                        .append(c.getCategory() != null ? c.getCategory() : "General");
                if (Boolean.TRUE.equals(c.getFoundation())) {
                    sb.append(", Foundation");
                }
                if (c.getLevel() != null && !c.getLevel().isBlank()) {
                    sb.append(", Level: ").append(c.getLevel());
                }
                sb.append(")\n");
            }
            cachedCourseContext = sb.toString();
            courseCacheExpiresAt = now.plusSeconds(COURSE_CACHE_TTL_SECONDS);
            return cachedCourseContext;
        } catch (Exception e) {
            log.debug("Could not load live course context for public chatbot: {}", e.getMessage());
            return cachedCourseContext;
        }
    }

    private List<ChatMessage> sanitizeHistory(List<ChatMessage> history) {
        if (history == null || history.isEmpty()) {
            return List.of();
        }
        int start = Math.max(0, history.size() - MAX_HISTORY_MESSAGES);
        List<ChatMessage> result = new ArrayList<>();
        for (int i = start; i < history.size(); i++) {
            ChatMessage item = history.get(i);
            if (item == null || item.content() == null || item.content().isBlank()) {
                continue;
            }
            String role = "assistant".equalsIgnoreCase(item.role()) ? "assistant" : "user";
            String content = item.content().trim();
            if (content.length() > MAX_MESSAGE_LENGTH) {
                content = content.substring(0, MAX_MESSAGE_LENGTH);
            }
            result.add(new ChatMessage(role, content));
        }
        return result;
    }

    private String callGemini(String systemPrompt, String message, List<ChatMessage> history) {
        try {
            List<Map<String, Object>> contents = new ArrayList<>();
            for (ChatMessage msg : history) {
                String geminiRole = "assistant".equals(msg.role()) ? "model" : "user";
                contents.add(Map.of(
                        "role", geminiRole,
                        "parts", List.of(Map.of("text", msg.content()))
                ));
            }
            contents.add(Map.of(
                    "role", "user",
                    "parts", List.of(Map.of("text", message))
            ));

            Map<String, Object> body = new LinkedHashMap<>();
            body.put("system_instruction", Map.of(
                    "parts", List.of(Map.of("text", systemPrompt))
            ));
            body.put("contents", contents);
            body.put("generationConfig", Map.of(
                    "temperature", 0.35,
                    "maxOutputTokens", 2048
            ));

            String payload = objectMapper.writeValueAsString(body);
            List<String> candidateModels = new ArrayList<>();
            candidateModels.add(geminiModel);
            if (!"gemini-3.5-flash-lite".equals(geminiModel)) {
                candidateModels.add("gemini-3.5-flash-lite");
            }

            for (String model : candidateModels) {
                String url = "https://generativelanguage.googleapis.com/v1beta/models/"
                        + model + ":generateContent?key=" + geminiApiKey.trim();

                HttpRequest request = HttpRequest.newBuilder()
                        .uri(URI.create(url))
                        .timeout(Duration.ofSeconds(6))
                        .header("Content-Type", "application/json")
                        .POST(HttpRequest.BodyPublishers.ofString(payload))
                        .build();

                HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
                if (response.statusCode() == 503 || response.statusCode() == 429) {
                    log.warn("Gemini API returned status {} for model {}, trying next/retry", response.statusCode(), model);
                    Thread.sleep(250);
                    continue;
                }
                if (response.statusCode() < 200 || response.statusCode() >= 300) {
                    log.warn("Gemini API returned status {} for model {}", response.statusCode(), model);
                    return null;
                }

                JsonNode root = objectMapper.readTree(response.body());
                JsonNode parts = root.path("candidates").path(0).path("content").path("parts");
                if (parts.isArray()) {
                    StringBuilder replyText = new StringBuilder();
                    for (JsonNode part : parts) {
                        if (part.path("thought").asBoolean(false)) {
                            continue;
                        }
                        String partText = part.path("text").asText("");
                        if (!partText.isBlank()) {
                            if (replyText.length() > 0) {
                                replyText.append("\n");
                            }
                            replyText.append(partText);
                        }
                    }
                    if (replyText.length() > 0) {
                        return replyText.toString();
                    }
                }
            }
            return null;
        } catch (Exception e) {
            log.warn("Gemini chat fallback triggered: {}", e.getMessage());
            return null;
        }
    }

    private String callOpenAi(String systemPrompt, String message, List<ChatMessage> history) {
        try {
            List<Map<String, String>> messages = new ArrayList<>();
            messages.add(Map.of("role", "system", "content", systemPrompt));
            for (ChatMessage msg : history) {
                messages.add(Map.of("role", msg.role(), "content", msg.content()));
            }
            messages.add(Map.of("role", "user", "content", message));

            Map<String, Object> body = new LinkedHashMap<>();
            body.put("model", openaiModel);
            body.put("messages", messages);
            body.put("temperature", 0.35);
            body.put("max_tokens", 380);

            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create("https://api.openai.com/v1/chat/completions"))
                    .timeout(Duration.ofSeconds(10))
                    .header("Content-Type", "application/json")
                    .header("Authorization", "Bearer " + openaiApiKey.trim())
                    .POST(HttpRequest.BodyPublishers.ofString(objectMapper.writeValueAsString(body)))
                    .build();

            HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
            if (response.statusCode() < 200 || response.statusCode() >= 300) {
                log.warn("OpenAI API returned status {}", response.statusCode());
                return null;
            }

            JsonNode root = objectMapper.readTree(response.body());
            JsonNode textNode = root.path("choices").path(0).path("message").path("content");
            return textNode.isMissingNode() ? null : textNode.asText();
        } catch (Exception e) {
            log.warn("OpenAI chat fallback triggered: {}", e.getMessage());
            return null;
        }
    }
}
