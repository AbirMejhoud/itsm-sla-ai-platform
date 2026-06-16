package com.example.itsm.repository;
import com.example.itsm.model.*; import org.springframework.data.mongodb.repository.MongoRepository; import java.util.*;
public interface TicketRepository extends MongoRepository<Ticket,String> { List<Ticket> findByClientId(String clientId); List<Ticket> findByAssignedTeam(TeamType team); }
