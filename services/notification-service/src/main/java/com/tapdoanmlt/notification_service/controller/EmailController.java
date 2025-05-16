package com.tapdoanmlt.notification_service.controller;

import com.tapdoanmlt.notification_service.dto.request.NotiRequest;
import com.tapdoanmlt.notification_service.dto.request.VerifyOtpRequest;
import com.tapdoanmlt.notification_service.dto.response.ApiResponse;
import com.tapdoanmlt.notification_service.dto.request.SendEmailRequest;
import com.tapdoanmlt.notification_service.dto.response.EmailResponse;
import com.tapdoanmlt.notification_service.exception.ErrorCode;
import com.tapdoanmlt.notification_service.service.EmailService;
import com.tapdoanmlt.notification_service.service.OtpStorageService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.security.SecureRandom;
import java.util.Map;

@RestController
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class EmailController {
    EmailService emailService;
    OtpStorageService otpStorageService;
    SecureRandom random = new SecureRandom();

    @PostMapping("/email/send")
    ApiResponse<EmailResponse> sendOtp(@RequestBody SendEmailRequest request) {
        String userEmail = request.getTo().getEmail();
        String otp = String.format("%06d", random.nextInt(1000000));
        otpStorageService.saveOtp(userEmail, otp);

        SendEmailRequest updatedRequest = SendEmailRequest.builder()
                .to(request.getTo())
                .htmlContent(generateHtmlContent(otp))
                .build();

        emailService.sendOtpEmail(userEmail, otp);
        return ApiResponse.<EmailResponse>builder()
                .result(null)
                .message("OTP sent successfully to " + userEmail)
                .build();
    }

    private String generateHtmlContent(String otp) {
        return "<html><body><p>Your OTP code is: <strong>" + otp + "</strong></p></body></html>";
    }

    @PostMapping("/email/verify")
    ApiResponse<Boolean> verifyOtp(@RequestBody VerifyOtpRequest request) {
        String email = request.getEmail();
        String otp = request.getOtp();
        String storedOtp = otpStorageService.getOtp(email);

        if (storedOtp != null && storedOtp.equals(otp)) {
            otpStorageService.removeOtp(email);
            return ApiResponse.<Boolean>builder()
                    .result(true)
                    .message("OTP is valid")
                    .build();
        }

        return ApiResponse.<Boolean>builder()
                .result(false)
                .message("Invalid or expired OTP")
                .code(ErrorCode.INVALID_KEY.getCode())
                .build();
    }


//    @PostMapping("/email/send/{accountId}")
//    public ApiResponse<EmailResponse> sendEmailById(@RequestBody SendEmailRequest request) {
//        String toEmail = request.getTo().getEmail();
//        String message = request.getHtmlContent();
//
//        emailService.sendEmailToUser(toEmail, message);
//
//        return ApiResponse.<EmailResponse>builder()
//                .result(null)
//                .message("Email sent successfully to " + toEmail)
//                .build();
//    }

    @PostMapping("/email/send/noti")
    public ResponseEntity<String> sendEmailNoti(@RequestBody NotiRequest request) {
        String toEmail = request.getEmail();
        String userName = request.getUsername();

        emailService.sendEmailToUser(toEmail, userName);

        return ResponseEntity.ok("sơn.com");
    }
}