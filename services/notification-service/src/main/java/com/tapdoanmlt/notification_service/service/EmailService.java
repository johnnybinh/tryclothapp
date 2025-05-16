package com.tapdoanmlt.notification_service.service;

import com.tapdoanmlt.notification_service.dto.request.EmailRequest;
import com.tapdoanmlt.notification_service.dto.request.SendEmailRequest;
import com.tapdoanmlt.notification_service.dto.request.Sender;
import com.tapdoanmlt.notification_service.dto.response.EmailResponse;
import com.tapdoanmlt.notification_service.exception.AppException;
import com.tapdoanmlt.notification_service.exception.ErrorCode;
import com.tapdoanmlt.notification_service.repository.httpclient.EmailClient;
import feign.FeignException;
import jakarta.validation.constraints.NotNull;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.experimental.NonFinal;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class EmailService {
    EmailClient emailClient;

    @NonFinal
    @Value("${email.api.key}")
    protected String apiKey;

    public void sendOtpEmail(String toEmail, String otpCode) {
        RestTemplate restTemplate = new RestTemplate();

        String url = "https://api.brevo.com/v3/smtp/email";

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.set("api-key", apiKey);

        Map<String, Object> body = new HashMap<>();
        Map<String, String> sender = new HashMap<>();
        sender.put("name", "Tap Doan MLT");
        sender.put("email", "lehuynhthien05@gmail.com");

        Map<String, String> to = new HashMap<>();
        to.put("email", toEmail);

        body.put("sender", sender);
        body.put("to", new Map[]{to});
        body.put("subject", "Your OTP Code");
        body.put("htmlContent", generateHtmlContent(otpCode));

        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(body, headers);

        try {
            ResponseEntity<String> response = restTemplate.postForEntity(url, entity, String.class);
        } catch (Exception e) {
            System.err.println("Error sending email: " + e.getMessage());
        }
    }

   private String generateHtmlContent(String otpCode) {
        return "<html>" +
                "<body>" +
                "<p>Your OTP code is: <strong>" + otpCode + "</strong></p>" +
                "<p>Please use this code to complete your verification process.</p>" +
                "<p>OTP code will expire in 2 minutes.</p>" +
                "<p>Thank you!</p>" +
                "</body>" +
                "</html>";
    }



    /**
     * Send an email to a user with a reminder about restocked items
     * @param toEmail The recipient's email address
     * @param username The recipient's username
     */
    public void sendEmailToUser(String toEmail, String username) {
        RestTemplate restTemplate = new RestTemplate();

        String url = "https://api.brevo.com/v3/smtp/email";

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.set("api-key", apiKey);

        Map<String, Object> body = new HashMap<>();
        Map<String, String> sender = new HashMap<>();
        sender.put("name", "Tap Doan MLT");
        sender.put("email", "lehuynhthien05@gmail.com");

        Map<String, String> to = new HashMap<>();
        to.put("email", toEmail);

        body.put("sender", sender);
        body.put("to", new Map[]{to});
        body.put("subject", "Reminder Stock");
        body.put("htmlContent", generateHtmlContentRemindStock(username));

        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(body, headers);

        try {
            ResponseEntity<String> response = restTemplate.postForEntity(url, entity, String.class);
            if (response.getStatusCode().is2xxSuccessful()) {
                System.out.println("Email sent successfully to: " + toEmail);
            }
        } catch (Exception e) {
            System.err.println("Error sending email: " + e.getMessage());
        }
    }

    public String generateHtmlContentRemindStock(String username) {
        return "<html>" +
                "<body>" +
                "<h1>Reminder</h1>" +
                "<h3>hello " + username + "</h3>" +
                "<p>One of the item you reserve has been restock.</p>" +
                "<p>Please check on the app.</p>" +
                "<p>Hope to see your money gone soon!</p>" +
                "</body>" +
                "</html>";
    }
}
