package com.tapdoanmlt.notification_service.service;

import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class OtpStorageService {
    private final ConcurrentHashMap<String, OtpEntry> otpStorage = new ConcurrentHashMap<>();

    public void saveOtp(String email, String otp) {
        LocalDateTime expirationTime = LocalDateTime.now().plusMinutes(1);
        otpStorage.put(email, new OtpEntry(otp, expirationTime));
    }

    public String getOtp(String email) {
        OtpEntry entry = otpStorage.get(email);
        if (entry != null) {
            LocalDateTime now = LocalDateTime.now();
            if (now.isBefore(entry.getExpirationTime())) {
                return entry.getOtp();
            }
        }
        otpStorage.remove(email);
        return null;
    }

    public boolean isOtpExpired(String email) {
        OtpEntry entry = otpStorage.get(email);
        return entry == null || LocalDateTime.now().isAfter(entry.getExpirationTime());
    }

    public void removeOtp(String email) {
        otpStorage.remove(email);
    }

    private static class OtpEntry {
        private final String otp;
        private final LocalDateTime expirationTime;

        public OtpEntry(String otp, LocalDateTime expirationTime) {
            this.otp = otp;
            this.expirationTime = expirationTime;
        }

        public String getOtp() {
            return otp;
        }

        public LocalDateTime getExpirationTime() {
            return expirationTime;
        }
    }
}