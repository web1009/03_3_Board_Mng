package com.study.common.config;

import com.study.auth.admin.service.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitializer implements ApplicationRunner {

    private final AdminService adminService;

    @Override
    public void run(ApplicationArguments args) {
        adminService.createDefaultIfEmpty();
    }
}
