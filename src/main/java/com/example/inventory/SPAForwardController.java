package com.example.inventory;

import java.io.IOException;

import jakarta.servlet.Filter;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.ServletRequest;
import jakarta.servlet.ServletResponse;
import jakarta.servlet.http.HttpServletRequest;

import org.springframework.stereotype.Component;

@Component
public class SPAForwardController implements Filter {

    @Override
    public void doFilter(ServletRequest req, ServletResponse res, FilterChain chain)
            throws IOException, ServletException {
        HttpServletRequest request = (HttpServletRequest) req;
        String path = request.getRequestURI();

        if (!path.startsWith("/api")
                && !path.startsWith("/h2-console")
                && !path.contains(".")
                && !path.equals("/index.html")
                && !path.equals("/")) {
            request.getRequestDispatcher("/index.html").forward(req, res);
            return;
        }

        chain.doFilter(req, res);
    }
}
