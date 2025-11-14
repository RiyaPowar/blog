package com.myblog.blog_backend.repository;

import com.myblog.blog_backend.model.Post;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface PostRepository extends JpaRepository<Post, Long> {
    
    List<Post> findByAuthor(String author);
    
    List<Post> findByTitleContaining(String keyword);
    
    List<Post> findAllByOrderByCreatedAtDesc();
}