package com.tapdoamlt.itemservice.client;

import com.tapdoamlt.itemservice.dtos.Item.request.NotiRequest;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@FeignClient(name = "notification-service", url = "http://localhost:8083/notification")
public interface NotificationClient {
    @PostMapping("/email/send/noti")
    void sendEmail(@RequestBody NotiRequest req);
}