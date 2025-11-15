package com.example.especiesinvasoras.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;
import org.springframework.transaction.annotation.EnableTransactionManagement;

@Configuration
@EnableJpaRepositories(basePackages = "com.example.especiesinvasoras.repositories")
@EnableTransactionManagement
public class RepositoryConfig {

}
