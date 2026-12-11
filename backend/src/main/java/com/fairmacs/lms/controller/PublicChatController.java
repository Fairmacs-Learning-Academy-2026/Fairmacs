package com.fairmacs.lms.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.fairmacs.lms.service.PublicChatService;
import com.fairmacs.lms.service.PublicChatService.ChatMessage;
import com.fairmacs.lms.service.PublicChatService.ChatResult;

/**
 * Public unauthenticated endpoint for the landing page AI assistant.
 */
@RestController
@RequestMapping("/api/public")
public class PublicChatController {

    private final PublicChatService publicChatService;

    public PublicChatController(PublicChatService publicChatService) {
        this.publicChatService = publicChatService;
    }

    public record PublicChatRequest(String message, List<ChatMessage> history) {}

    @PostMapping("/chat")
    public ResponseEntity<ChatResult> chat(@RequestBody(required = false) PublicChatRequest request) {
        if (request == null || request.message() == null || request.message().isBlank()) {
            return ResponseEntity.badRequest().body(new ChatResult(null, "fallback", "local"));
        }
        ChatResult result = publicChatService.generateReply(request.message(), request.history());
        return ResponseEntity.ok(result);
    }
}
