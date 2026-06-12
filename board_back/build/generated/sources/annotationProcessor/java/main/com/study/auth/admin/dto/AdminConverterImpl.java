package com.study.auth.admin.dto;

import com.study.auth.admin.domain.Admin;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-06-12T14:08:40+0900",
    comments = "version: 1.5.5.Final, compiler: IncrementalProcessingEnvironment from gradle-language-java-8.14.3.jar, environment: Java 17.0.18 (Eclipse Adoptium)"
)
@Component
public class AdminConverterImpl implements AdminConverter {

    @Override
    public AdminResponse toResponse(Admin admin) {
        if ( admin == null ) {
            return null;
        }

        Long id = null;
        String username = null;

        id = admin.getId();
        username = admin.getUsername();

        AdminResponse adminResponse = new AdminResponse( id, username );

        return adminResponse;
    }
}
