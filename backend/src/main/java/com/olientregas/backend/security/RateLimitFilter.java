package com.olientregas.backend.security;

import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import javax.servlet.FilterChain;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;

@Component
public class RateLimitFilter extends OncePerRequestFilter {

    private final Map<String, AtomicInteger> tentativas = new ConcurrentHashMap<>();
    private final Map<String, Long> bloqueados = new ConcurrentHashMap<>();
    private static final int MAX_TENTATIVAS = 5;
    private static final long TEMPO_BLOQUEIO = 60000; // 1 minuto

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain chain) throws ServletException, IOException {

        if (!request.getRequestURI().equals("/auth/login")) {
            chain.doFilter(request, response);
            return;
        }

        String ip = request.getRemoteAddr();
        long agora = System.currentTimeMillis();

        // verifica se está bloqueado
        if (bloqueados.containsKey(ip)) {
            long tempoBloqueio = bloqueados.get(ip);
            if (agora - tempoBloqueio < TEMPO_BLOQUEIO) {
                response.setStatus(429);
                response.getWriter().write("Muitas tentativas. Tente novamente em 1 minuto.");
                return;
            } else {
                bloqueados.remove(ip);
                tentativas.remove(ip);
            }
        }

        // conta tentativas
        tentativas.computeIfAbsent(ip, k -> new AtomicInteger(0));
        int count = tentativas.get(ip).incrementAndGet();

        if (count > MAX_TENTATIVAS) {
            bloqueados.put(ip, agora);
            response.setStatus(429);
            response.getWriter().write("Muitas tentativas. Tente novamente em 1 minuto.");
            return;
        }

        chain.doFilter(request, response);
    }
}