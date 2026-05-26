package com.olientregas.backend.controller;

import com.olientregas.backend.dto.PedidoDTO;
import com.olientregas.backend.model.Pedido;
import com.olientregas.backend.service.PedidoService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import javax.validation.Valid;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/pedidos")
@RequiredArgsConstructor
public class PedidoController {

    private final PedidoService pedidoService;

    @PostMapping
    public ResponseEntity<Pedido> cadastrar(@Valid @RequestBody PedidoDTO dto) {
        return ResponseEntity.ok(pedidoService.cadastrar(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Pedido> editar(@PathVariable Long id, @Valid @RequestBody PedidoDTO dto) {
        return ResponseEntity.ok(pedidoService.editar(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable Long id) {
        pedidoService.deletar(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping
    public ResponseEntity<List<Pedido>> listarPorDia(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate data) {
        return ResponseEntity.ok(pedidoService.listarPorDia(data));
    }

    @GetMapping("/rotas")
    public ResponseEntity<List<Pedido>> listarRotas(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate data) {
        return ResponseEntity.ok(pedidoService.listarPorDiaOrdenado(data));
    }

    @GetMapping("/agenda")
    public ResponseEntity<List<Map<String, Object>>> agenda() {
        return ResponseEntity.ok(pedidoService.gerarAgenda());
    }

    @PatchMapping("/{id}/entregar")
    public ResponseEntity<Pedido> marcarEntregue(@PathVariable Long id) {
        return ResponseEntity.ok(pedidoService.marcarEntregue(id));
    }

    @PatchMapping("/dia/{data}/entregar")
    public ResponseEntity<List<Pedido>> marcarDiaEntregue(
            @PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate data) {
        return ResponseEntity.ok(pedidoService.marcarTodosDiaEntregue(data));
    }

    @GetMapping("/{id}/valor-final")
    public ResponseEntity<Map<String, BigDecimal>> valorFinal(@PathVariable Long id) {
        Pedido pedido = pedidoService.buscarPorId(id);
        BigDecimal valorFinal = pedidoService.calcularValorFinal(pedido);
        return ResponseEntity.ok(Map.of("valorFinal", valorFinal));
    }

    @GetMapping("/total-dia")
    public ResponseEntity<Map<String, BigDecimal>> totalPorDia(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate data) {
        List<Pedido> pedidos = pedidoService.listarPorDia(data);
        BigDecimal total = pedidos.stream()
                .map(p -> pedidoService.calcularValorFinal(p))
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        return ResponseEntity.ok(Map.of("totalDia", total));
    }
}