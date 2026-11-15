package com.epbank.backend.controller;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class SessionTestController {

    @GetMapping("/api/session-test")
    public String testSession(Authentication authentication) {
        return "Authenticated as: " + authentication.getName();
    }
}