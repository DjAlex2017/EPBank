package com.epbank.backend.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;

import org.springframework.http.ResponseEntity;

import com.epbank.backend.dto.RegisterRequest;
import com.epbank.backend.dto.CustomerResponse;
import com.epbank.backend.dto.LoginRequest;
import com.epbank.backend.dto.LoginResponse;
import com.epbank.backend.service.CustomerService;

import jakarta.servlet.http.HttpServletRequest;

import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import org.springframework.security.web.context.SecurityContextRepository;

/* Annotation definitions
@RestController - This class handles HTTP requests and returns data, usually JSON.
@RequestMapping() - gives the controller a base URL, so everything inside starts with ("/api/customers")
@PostMapping() - This method handles POST /api/customers/register
@RequestBody - Spring takes incoming JSON and converts it into a customer object */

@RestController 
@RequestMapping("/api/customers")
@CrossOrigin(origins = "http://localhost:5173")
public class CustomerController {
    private final CustomerService customerService;

    public CustomerController(CustomerService customerService){
        this.customerService = customerService;
    }

    @PostMapping("/register")
    public CustomerResponse registerCustomer(@RequestBody RegisterRequest request){
        return customerService.registerCustomer(request);
    }


@PostMapping("/login")
public LoginResponse loginCustomer(
        @RequestBody LoginRequest request,
        HttpServletRequest httpRequest) {

    // Step 1: Verify credentials using our existing service
    LoginResponse response = customerService.loginCustomer(request);

    // Step 2: Create an authenticated Spring Security object
    Authentication authentication =
        new UsernamePasswordAuthenticationToken(
            response.getEmail(),
            null,
            java.util.List.of(
                new org.springframework.security.core.authority.SimpleGrantedAuthority("ROLE_CUSTOMER")
            )
        );

    // Step 3: Create a new security context
    SecurityContext context =
        SecurityContextHolder.createEmptyContext();

    context.setAuthentication(authentication);

    SecurityContextHolder.setContext(context);

    // Step 4: Prevent session fixation
    httpRequest.getSession(true);
    httpRequest.changeSessionId();

    // Step 5: Save authentication in the HTTP session
    SecurityContextRepository repository =
        new HttpSessionSecurityContextRepository();

    repository.saveContext(
        context,
        httpRequest,
        ((org.springframework.web.context.request.ServletRequestAttributes)
            org.springframework.web.context.request.RequestContextHolder
                .currentRequestAttributes()).getResponse()
    );

    return response;
}


@GetMapping("/me")
public ResponseEntity<LoginResponse> getCurrentCustomer(
        Authentication authentication) {

    // Step 1: Check authentication
    if (authentication == null
            || !authentication.isAuthenticated()
            || authentication instanceof AnonymousAuthenticationToken) {

        return ResponseEntity.status(401).build();
    }

    // Step 2: Get the email from the Spring Security session
    String email = authentication.getName();

    // Step 3: Retrieve the customer from PostgreSQL
    LoginResponse customer =
        customerService.getCustomerByEmail(email);

    // Step 4: Return customer information as JSON
    return ResponseEntity.ok(customer);
}


}
