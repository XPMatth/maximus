package com.olientregas.backend.controller;

import com.olientregas.backend.service.UsuarioService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/usuarios")
@RequiredArgsConstructor
public class UsuarioController {

    private final UsuarioService usuarioService;

    @PostMapping("/registrar")
    public ResponseEntity<?> registrar(@RequestBody UsuarioRequest request) {
        try {
            usuarioService.registrar(request.getUsername(), request.getPassword(), "ENTREGADOR");
            return ResponseEntity.ok("Usuário criado com sucesso");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @Data
    static class UsuarioRequest {
        private String username;
        private String password;
    }
}