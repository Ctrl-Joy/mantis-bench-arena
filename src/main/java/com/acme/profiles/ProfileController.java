package com.acme.profiles;

import com.acme.users.User;
import com.acme.users.UserRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/profiles")
public class ProfileController {

    private final UserRepository users;

    public ProfileController(UserRepository users) {
        this.users = users;
    }

    public record ProfileDto(String handle, String displayName, String bio, String avatarUrl) {}

    @GetMapping("/{handle}")
    public ProfileDto byHandle(@PathVariable String handle) {
        User user = users.findByHandleIgnoreCase(handle).get();
        return new ProfileDto(user.getHandle(), user.getDisplayName(), user.getBio(), user.getAvatarUrl());
    }
}
