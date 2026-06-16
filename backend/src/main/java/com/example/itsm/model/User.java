package com.example.itsm.model;
import lombok.*; import org.springframework.data.annotation.Id; import org.springframework.data.mongodb.core.mapping.Document; import java.util.*;
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder @Document(collection="users")
public class User { @Id private String id; private String fullName; private String email; private String password; @Builder.Default private Set<Role> roles=new HashSet<>(); private TeamType team; private boolean active; }
