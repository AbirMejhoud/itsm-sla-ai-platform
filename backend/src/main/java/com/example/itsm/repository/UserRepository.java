package com.example.itsm.repository;
import com.example.itsm.model.*; import org.springframework.data.mongodb.repository.MongoRepository; import java.util.*;
public interface UserRepository extends MongoRepository<User,String> { Optional<User> findByEmail(String email); List<User> findByTeam(TeamType team); List<User> findByRolesContaining(Role role); }
