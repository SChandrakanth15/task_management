package com.taskmanagement.backend.repository;

import com.taskmanagement.backend.model.Task;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface TaskRepository extends MongoRepository<Task, String> {
}
