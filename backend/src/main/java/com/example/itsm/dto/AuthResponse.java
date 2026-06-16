package com.example.itsm.dto; import com.example.itsm.model.*; import lombok.*; import java.util.*;
@Getter @Builder public class AuthResponse { private String token; private String id; private String fullName; private String email; private Set<Role> roles; private TeamType team; }
