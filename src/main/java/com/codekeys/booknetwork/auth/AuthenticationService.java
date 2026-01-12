package com.codekeys.booknetwork.auth;

import com.codekeys.booknetwork.role.RoleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthenticationService {
    private final RoleRepository roleRepository;
    public void register(RegistrationRequest request) {
        var userRole = roleRepository.findByName();
    }
}
