package com.olientregas.backend.service;

import com.olientregas.backend.model.Pedido;
import com.olientregas.backend.repository.PedidoRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class PedidoServiceTest {

    @Mock
    private PedidoRepository pedidoRepository;

    @InjectMocks
    private PedidoService pedidoService;

    private Pedido pedidoNaoPerecivel;
    private Pedido pedidoPerecivel;

    @BeforeEach
    void setUp() {
        pedidoNaoPerecivel = new Pedido();
        pedidoNaoPerecivel.setId(1L);
        pedidoNaoPerecivel.setNomeDestinatario("João");
        pedidoNaoPerecivel.setEnderecoDestinatario("Rua A, 123");
        pedidoNaoPerecivel.setPerecivel(false);
        pedidoNaoPerecivel.setValor(new BigDecimal("100.00"));
        pedidoNaoPerecivel.setDataCadastro(LocalDate.now());
        pedidoNaoPerecivel.setDataEntrega(LocalDate.now().plusDays(3));
        pedidoNaoPerecivel.setDiaProgramado(LocalDate.now());
        pedidoNaoPerecivel.setEntregue(false);

        pedidoPerecivel = new Pedido();
        pedidoPerecivel.setId(2L);
        pedidoPerecivel.setNomeDestinatario("Maria");
        pedidoPerecivel.setEnderecoDestinatario("Rua B, 456");
        pedidoPerecivel.setPerecivel(true);
        pedidoPerecivel.setValor(new BigDecimal("100.00"));
        pedidoPerecivel.setDataCadastro(LocalDate.now());
        pedidoPerecivel.setDataEntrega(LocalDate.now().plusDays(2));
        pedidoPerecivel.setDiaProgramado(LocalDate.now());
        pedidoPerecivel.setEntregue(false);
    }

    // ── Testes de desconto ──────────────────────────────────────

    @Test
    void deveRetornarValorIntegroSemAtraso() {
        BigDecimal resultado = pedidoService.calcularValorFinal(pedidoNaoPerecivel);
        assertEquals(new BigDecimal("100.00"), resultado);
    }

    @Test
    void deveCalcularDescontoDe20PorcentoPorDiaParaNaoPerecivel() {
        pedidoNaoPerecivel.setEntregue(true);
        pedidoNaoPerecivel.setDataEntregaRealizada(
            pedidoNaoPerecivel.getDataEntrega().plusDays(1)
        );
        BigDecimal resultado = pedidoService.calcularValorFinal(pedidoNaoPerecivel);
        assertEquals(new BigDecimal("80.00"), resultado.setScale(2));
    }

    @Test
    void deveCalcularDescontoDe40PorcentoPorDiaParaPerecivel() {
        pedidoPerecivel.setEntregue(true);
        pedidoPerecivel.setDataEntregaRealizada(
            pedidoPerecivel.getDataEntrega().plusDays(1)
        );
        BigDecimal resultado = pedidoService.calcularValorFinal(pedidoPerecivel);
        assertEquals(new BigDecimal("60.00"), resultado.setScale(2));
    }

    @Test
    void deveRetornarZeroQuandoDescontoUltrapassar100Porcento() {
        pedidoNaoPerecivel.setEntregue(true);
        pedidoNaoPerecivel.setDataEntregaRealizada(
            pedidoNaoPerecivel.getDataEntrega().plusDays(10)
        );
        BigDecimal resultado = pedidoService.calcularValorFinal(pedidoNaoPerecivel);
        assertEquals(BigDecimal.ZERO, resultado);
    }

    // ── Testes de agendamento ───────────────────────────────────

    @Test
    void deveAgendarPedidoNoMesmoDiaSeHaVaga() {
        when(pedidoRepository.countByDiaProgramado(any())).thenReturn(0L);
        when(pedidoRepository.save(any())).thenAnswer(i -> i.getArgument(0));

        com.olientregas.backend.dto.PedidoDTO dto = new com.olientregas.backend.dto.PedidoDTO();
        dto.setNomeDestinatario("Carlos");
        dto.setEnderecoDestinatario("Rua C, 789");
        dto.setPerecivel(false);
        dto.setValor(new BigDecimal("50.00"));

        Pedido resultado = pedidoService.cadastrar(dto);
        assertEquals(LocalDate.now(), resultado.getDiaProgramado());
    }

    @Test
    void deveRealocarParaProximoDiaSeAtingirLimiteDe6Pedidos() {
        LocalDate hoje = LocalDate.now();
        LocalDate amanha = hoje.plusDays(1);

        when(pedidoRepository.countByDiaProgramado(hoje)).thenReturn(6L);
        when(pedidoRepository.countByDiaProgramado(amanha)).thenReturn(0L);
        when(pedidoRepository.save(any())).thenAnswer(i -> i.getArgument(0));

        com.olientregas.backend.dto.PedidoDTO dto = new com.olientregas.backend.dto.PedidoDTO();
        dto.setNomeDestinatario("Carlos");
        dto.setEnderecoDestinatario("Rua C, 789");
        dto.setPerecivel(false);
        dto.setValor(new BigDecimal("50.00"));

        Pedido resultado = pedidoService.cadastrar(dto);
        assertNotEquals(hoje, resultado.getDiaProgramado());
    }

    // ── Testes de ordenação ─────────────────────────────────────

    @Test
    void deveOrdenarPereceiveisAntesDeNaoPereciveisPorDia() {
        when(pedidoRepository.findByDiaProgramado(any()))
                .thenReturn(List.of(pedidoNaoPerecivel, pedidoPerecivel));

        List<Pedido> resultado = pedidoService.listarPorDiaOrdenado(LocalDate.now());

        assertTrue(resultado.get(0).isPerecivel());
        assertFalse(resultado.get(1).isPerecivel());
    }

    // ── Testes de marcar entregue ───────────────────────────────

    @Test
    void deveMarcarPedidoComoEntregueERegistrarData() {
        when(pedidoRepository.findById(1L))
                .thenReturn(Optional.of(pedidoNaoPerecivel));
        when(pedidoRepository.save(any())).thenAnswer(i -> i.getArgument(0));

        Pedido resultado = pedidoService.marcarEntregue(1L);

        assertTrue(resultado.isEntregue());
        assertEquals(LocalDate.now(), resultado.getDataEntregaRealizada());
    }

    // ── Testes de prazo ─────────────────────────────────────────

    @Test
    void deveDeterminarPrazoCorretoPorTipo() {
        when(pedidoRepository.countByDiaProgramado(any())).thenReturn(0L);
        when(pedidoRepository.save(any())).thenAnswer(i -> i.getArgument(0));

        com.olientregas.backend.dto.PedidoDTO dtoPerecivel = new com.olientregas.backend.dto.PedidoDTO();
        dtoPerecivel.setNomeDestinatario("Ana");
        dtoPerecivel.setEnderecoDestinatario("Rua D");
        dtoPerecivel.setPerecivel(true);
        dtoPerecivel.setValor(new BigDecimal("80.00"));

        Pedido resultado = pedidoService.cadastrar(dtoPerecivel);
        assertEquals(LocalDate.now().plusDays(2), resultado.getDataEntrega());
    }
}